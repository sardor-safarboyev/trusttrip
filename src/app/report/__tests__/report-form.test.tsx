import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ReportForm } from "@/app/report/report-form";

describe("ReportForm", () => {
  it("submits a complete report and confirms local saving", async () => {
    const user = userEvent.setup();
    render(<ReportForm />);

    await user.type(screen.getByLabelText("Your name"), "Dilnoza R.");

    const confirmedButtons = screen.getAllByRole("button", { name: "Confirmed" });
    await user.click(confirmedButtons[0]);

    await user.click(screen.getByRole("radio", { name: "4 out of 5" }));

    await user.type(
      screen.getByLabelText("What changed? What should the next visitor know?"),
      "The lake path and sauna were excellent. The pool in the listing is indoors only — ask before booking if the pool matters to you.",
    );

    await user.click(
      screen.getByRole("checkbox", {
        name: /This is my own honest account of a visit/i,
      }),
    );

    await user.click(screen.getByRole("button", { name: "Submit report" }));

    await waitFor(() => {
      expect(screen.getByText(/Report saved on this device/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Thank you — the next traveller owes you one/i)).toBeInTheDocument();

    const stored = JSON.parse(
      window.localStorage.getItem("trusttrip.contributions.v1") ?? "[]",
    ) as Array<{ destinationId: string; author?: string; rating: number }>;
    expect(stored).toHaveLength(1);
    expect(stored[0].destinationId).toBe("charvak-panorama-lodge");
    expect(stored[0].author).toBe("Dilnoza R.");
    expect(stored[0].rating).toBe(4);
  });

  it("keeps submission disabled until consent is given", async () => {
    const user = userEvent.setup();
    render(<ReportForm />);

    expect(screen.getByRole("button", { name: "Submit report" })).toBeDisabled();

    await user.click(
      screen.getByRole("checkbox", {
        name: /This is my own honest account of a visit/i,
      }),
    );

    expect(screen.getByRole("button", { name: "Submit report" })).toBeEnabled();
  });
});
