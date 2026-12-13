import { translateKey } from "./dictionary";
import type { Lang } from "./types";

type State = { original: string; translated: string };

const textState = new WeakMap<Text, State>();
const attrState = new WeakMap<Element, Map<string, State>>();

const ATTRIBUTES = ["placeholder", "aria-label", "title", "alt"];
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"]);

function normalize(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function rewriteText(node: Text, lang: Lang): boolean {
  const raw = node.nodeValue ?? "";
  if (!raw.trim()) return false;
  const state = textState.get(node);

  if (lang === "en") {
    if (state && raw === state.translated) {
      node.nodeValue = state.original;
      return true;
    }
    return false;
  }

  // React may have replaced the node content since the last pass.
  const base = state && raw === state.translated ? state.original : raw;
  const key = normalize(base);
  const translated = translateKey(key);
  if (!translated) {
    if (state && raw === state.translated) {
      node.nodeValue = state.original;
      return true;
    }
    return false;
  }
  if (raw === translated) {
    textState.set(node, { original: base, translated });
    return false;
  }

  const leading = base.match(/^\s*/)?.[0] ?? "";
  const trailing = base.match(/\s*$/)?.[0] ?? "";
  const next = `${leading}${translated}${trailing}`;
  textState.set(node, { original: base, translated: next });
  node.nodeValue = next;
  return true;
}

function rewriteAttributes(element: Element, lang: Lang): boolean {
  let changed = false;
  let states = attrState.get(element);
  if (!states) {
    states = new Map();
    attrState.set(element, states);
  }
  for (const name of ATTRIBUTES) {
    const current = element.getAttribute(name);
    if (!current) continue;
    const state = states.get(name);
    if (lang === "en") {
      if (state && current === state.translated) {
        element.setAttribute(name, state.original);
        changed = true;
      }
      continue;
    }
    const base = state && current === state.translated ? state.original : current;
    const translated = translateKey(normalize(base));
    if (!translated) {
      if (state && current === state.translated) {
        element.setAttribute(name, state.original);
        changed = true;
      }
      continue;
    }
    if (current === translated) continue;
    states.set(name, { original: base, translated });
    element.setAttribute(name, translated);
    changed = true;
  }
  return changed;
}

function walk(root: Node, lang: Lang): void {
  if (root.nodeType === Node.TEXT_NODE) {
    rewriteText(root as Text, lang);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;

  const element = root as Element;
  const tag = element.tagName?.toUpperCase();
  if (tag && SKIP_TAGS.has(tag)) return;
  if (element.nodeType === Node.ELEMENT_NODE) rewriteAttributes(element, lang);

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) {
      const parentTag = current.parentElement?.tagName.toUpperCase();
      if (!parentTag || !SKIP_TAGS.has(parentTag)) rewriteText(current as Text, lang);
    } else {
      const child = current as Element;
      if (!SKIP_TAGS.has(child.tagName.toUpperCase())) rewriteAttributes(child, lang);
    }
    current = walker.nextNode();
  }
}

/** Translate one element subtree (used by the initial pass and new DOM nodes). */
export function translateSubtree(root: Node, lang: Lang): void {
  walk(root, lang);
}

/** Translate the whole document body. */
export function translateDocument(lang: Lang): void {
  if (typeof document === "undefined") return;
  if (document.body) walk(document.body, lang);
}
