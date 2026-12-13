import type { Lang } from "./types";

/**
 * Uzbek (Latin) translations keyed by the exact English interface string.
 * Whitespace is normalised before lookup, so multi-line JSX copy matches too.
 * Destination names and proper nouns are intentionally left untranslated.
 */
const uz: Record<string, string> = {
  // ---------- Global / shell ----------
  Explore: "Ko'rish",
  "How trust works": "Ishonch qanday ishlaydi",
  "For venues": "Turar joylar uchun",
  "My reports": "Mening hisobotlarim",
  "Report a visit": "Tashrif haqida yozish",
  "Report a visit (+50 TP)": "Tashrif haqida yozish (+50 TP)",
  "Open menu": "Menyuni ochish",
  "Close menu": "Menyuni yopish",
  "Site menu": "Sayt menyusi",
  "Main navigation": "Asosiy navigatsiya",
  "Mobile navigation": "Mobil navigatsiya",
  "Read the trust method": "Ishonch uslubini o'qish",
  "DEMO PREVIEW": "DEMO KO'RINISH",
  "Sample evidence for the Tashkent region. Not live verification.":
    "Toshkent viloyati uchun namunaviy dalillar. Jonli tekshiruv emas.",
  "Demo preview: all evidence, photos, reports, and venue profiles on this site are illustrative sample data, not live verification.":
    "Demo ko'rinish: bu saytdagi barcha dalillar, suratlar, hisobotlar va turar joy profillari namunaviy ma'lumot bo'lib, jonli tekshiruv emas.",
  "Visual signals are possible differences suggested by a demo image-analysis workflow. Angles, seasons, editing, and renovations can explain them. They are not evidence of fraud and must be checked by a person.":
    "Vizual belgilar — demo surat tahlili ish jarayoni taklif qilgan mumkin bo'lgan farqlar. Burchak, fasl, tahrir va ta'mirlash ularni izohlashi mumkin. Ular firibgarlik dalili emas va inson tomonidan tekshirilishi shart.",
  Discover: "Kashf etish",
  Evidence: "Dalillar",
  Contribute: "Hissa qo'shish",
  "Explore stays": "Turar joylarni ko'rish",
  "Lake escapes": "Ko'l sayohatlari",
  "Ski & snow": "Chang'i va qor",
  Wellness: "Sog'lomlashtirish",
  "Facility statuses": "Qulaylik holatlari",
  "Advertised vs reality": "Reklama va voqelik",
  "Photo credits": "Surat mualliflari",
  "Venue dashboard": "Turar joy paneli",
  "Know the reality before you go. Dated visitor evidence for stays around Tashkent.":
    "Borishdan oldin voqelikni biling. Toshkent atrofidagi turar joylar uchun sanali tashrifchi dalillari.",
  "Demo mode · no account": "Demo rejimi · akkauntsiz",
  Method: "Uslub",
  "Back home": "Bosh sahifaga",
  "Explore the reality before you go": "Borishdan oldin voqelikni ko'ring",

  // ---------- Explore ----------
  "Find your next stay": "Dam olish maskanini tanlang",
  "Verified photos and real facility conditions":
    "Haqiqiy suratlar va tekshirilgan holatlar",
  "Tashkent region · sample atlas": "Toshkent viloyati · namunaviy atlas",
  "Demo evidence · updated Dec 2026": "Demo dalillar · 2026-yil dekabrda yangilangan",
  "Find a stay you can": "Ishonishingiz mumkin bo'lgan",
  "trust.": "turar joyni toping.",
  "escapes, checked against dated visitor evidence — not just the brochure.":
    "sayohat joyi sanali tashrifchi dalillari bilan tekshirilgan — faqat reklama emas.",
  "Search destinations": "Manzillarni qidirish",
  "Charvak, sauna, family stay…": "Charvak, sauna, oilaviy dam olish…",
  "Clear search": "Qidiruvni tozalash",
  Filters: "Filtrlar",
  Search: "Qidirish",
  "All stays": "Barcha turar joylar",
  "All zones": "Barcha hududlar",
  "Trip type": "Sayohat turi",
  "Price per night": "Bir kecha narxi",
  "Any price": "Har qanday narx",
  "Any state": "Har qanday holat",
  Facilities: "Qulayliklar",
  Less: "Kamroq",
  More: "Ko'proq",
  Zone: "Hudud",
  stay: "turar joy",
  stays: "turar joy",
  "for": "uchun",
  Reset: "Tiklash",
  "Sort results": "Natijalarni saralash",
  Recommended: "Tavsiya etilgan",
  "Lowest price": "Eng past narx",
  "Recently checked": "Yaqinda tekshirilgan",
  "Most evidence": "Eng ko'p dalil",
  "No stays match those filters": "Bu filtrlarga mos turar joy topilmadi",
  "The demo has a small curated catalogue. Remove a filter and try again.":
    "Demoda kichik tanlangan katalog bor. Filtrni olib tashlab, qayta urinib ko'ring.",
  "Clear filters": "Filtrlarni tozalash",
  "Refine the catalogue": "Katalogni aniqlashtiring",
  "Close filters": "Filtrlarni yopish",
  "Filter stays": "Turar joylarni filtrlash",
  active: "faol",
  "Show": "Ko'rsatish",
  "Field pick": "Maydon tanlovi",
  From: "Dan boshlab",
  confirmed: "tasdiqlangan",
  "to review": "tekshirish kerak",
  "all clear": "hammasi joyida",
  "Sample data · Tashkent region": "Namunaviy ma'lumot · Toshkent viloyati",
  Popular: "Ommabop",

  // ---------- Home hero search ----------
  "Search Tashkent-region stays": "Toshkent viloyatidagi turar joylarni qidirish",
  "Where to?": "Qayerga?",
  "Charvak, Chimgan, a cedar cabin…": "Charvak, Chimgan, sadr uyi…",
  Region: "Hudud",
  "All Tashkent region": "Butun Toshkent viloyati",
  "Any kind of escape": "Har qanday dam olish",
  "Find stays": "Turar joy topish",
  "Destination suggestions": "Manzil takliflari",
  "Matching demo stays": "Mos keluvchi demo turar joylar",
  "A few places to start": "Boshlash uchun bir necha joy",
  View: "Ko'rish",
  "No demo stay matches": "Mos keluvchi demo turar joy yo'q",
  "Try a shorter place name.": "Qisqaroq joy nomini sinab ko'ring.",
  "Esc to close": "Yopish uchun Esc",
  "Under 500k": "500 mingdan arzon",

  // ---------- Destination page ----------
  Home: "Bosh sahifa",
  "Evidence snapshot": "Dalillar ko'rinishi",
  "claim needs": "da'vo",
  "claims need": "da'vo",
  "a closer look": "diqqat bilan ko'rib chiqishni talab qiladi",
  "Every checked claim currently matches recent evidence":
    "Hozircha har bir tekshirilgan da'vo so'nggi dalillarga mos keladi",
  "evidence items from": "dalil",
  "source types. Last update": "manba turidan. So'nggi yangilanish",
  "What the statuses mean": "Holatlar nimani bildiradi",
  "Distribution of facility evidence states": "Qulaylik dalillari holatlari taqsimoti",
  "Most useful next step": "Eng foydali keyingi qadam",
  "Add a fresh check": "Yangi tekshiruv qo'shish",
  "All checked facilities currently match. A fresh report still helps keep the evidence current.":
    "Barcha tekshirilgan qulayliklar hozircha mos keladi. Yangi hisobot dalillarni dolzarb saqlashga yordam beradi.",
  "Evidence coverage": "Dalillar qamrovi",
  "of": "dan",
  "facilities checked": "qulaylik tekshirilgan",
  "Latest evidence": "So'nggi dalil",
  "Checked": "Tekshirilgan",
  "illustrative demo price": "namunaviy demo narx",
  "Best for": "Kimlar uchun",
  "Drive": "Yo'l vaqti",
  "Season": "Fasl",
  "The stay": "Turar joy",
  "What it is actually like": "Aslida qanday",
  "Claim by claim": "Da'vo bo'yicha",
  "Facilities & evidence": "Qulayliklar va dalillar",
  "Open any row to see the dated source. A status reflects the evidence, not a judgement about the venue.":
    "Sanani ko'rish uchun istalgan qatorni oching. Holat dalilni aks ettiradi, turar joy haqidagi hukmni emas.",
  "claims tracked": "da'vo kuzatilmoqda",
  "The photos deserve context": "Suratlar izohga muhtoj",
  "Drag the divider. These are sample images chosen to illustrate a difference, not proof of misrepresentation. Season, angle, and renovation can explain a lot.":
    "Ajratgichni suring. Bu farqni ko'rsatish uchun tanlangan namunaviy suratlar, noto'g'ri ko'rsatish isboti emas. Fasl, burchak va ta'mirlash ko'p narsani izohlaydi.",
  "From people who went": "Borib kelganlar fikri",
  "Visitor reports": "Tashrifchilar hisobotlari",
  "Sample first-hand accounts with the facilities each visitor actually checked.":
    "Har bir tashrifchi haqiqatda tekshirgan qulayliklar bilan namunaviy birinchi shaxs hikoyalari.",
  Venue: "Turar joy",
  "demo listing": "demo e'lon",
  "Check-in": "Kirish",
  "Check-out": "Chiqish",
  Operator: "Operator",
  "Reply rate": "Javob berish darajasi",
  "Contact (demo)": "Aloqa (demo)",
  Policies: "Qoidalar",
  "Demo contact details. Not for real bookings. Claims last updated":
    "Demo aloqa ma'lumotlari. Haqiqiy bron uchun emas. Da'volar oxirgi marta yangilangan",
  Location: "Joylashuv",
  "Illustrative location card. The demo does not include turn-by-turn maps.":
    "Namunaviy joylashuv kartasi. Demoda navigatsiya xaritalari yo'q.",
  "More in": "Ko'proq",
  "Practical notes": "Amaliy eslatmalar",
  "Been here recently?": "Yaqinda shu yerda bo'ldingizmi?",
  "Three minutes of detail helps the next traveller more than a star rating.":
    "Uch daqiqalik tafsilot keyingi sayohatchiga yulduz bahosidan ko'proq yordam beradi.",
  "Submit a report": "Hisobot yuborish",
  "Back to all destinations": "Barcha manzillarga qaytish",
  "Open venue dashboard": "Turar joy panelini ochish",
  "Demo disclosure.": "Demo haqida ma'lumot.",
  "Read the trust method and limits": "Ishonch uslubi va cheklovlarini o'qish",
  Breadcrumb: "Yo'l xaritasi",
  "sample reports": "namunaviy hisobot",

  // ---------- Status / source / zone / trip / price ----------
  Confirmed: "Tasdiqlangan",
  Contradicted: "Zid",
  Outdated: "Eskirgan",
  Unknown: "Noma'lum",
  Conflicted: "Bahsli",
  "A recent visitor or inspection observed this facility matching the venue's claim.":
    "Yaqinda tashrif buyurgan yoki tekshiruv o'tkazgan shaxs bu qulaylikning reklamadagi da'voga mos kelishini kuzatgan.",
  "Recent evidence disagrees with the claim. This is not a finding of fraud.":
    "So'nggi dalillar da'voga zid. Bu firibgarlik xulosasi emas.",
  "The last useful evidence is more than 18 months old. It may still be true, but it needs a fresh check.":
    "So'nggi foydali dalil 18 oydan eski. Bu hali ham to'g'ri bo'lishi mumkin, lekin yangi tekshiruv kerak.",
  "There is not enough recent evidence to support or challenge this claim.":
    "Bu da'voni tasdiqlash yoki rad etish uchun yetarli yangi dalil yo'q.",
  "Recent sources disagree. Read the evidence before relying on this facility.":
    "So'nggi manbalar bir-biriga zid. Bu qulaylikka tayanishdan oldin dalillarni o'qing.",
  "Visitor report": "Tashrifchi hisoboti",
  Visitor: "Tashrifchi",
  "Field inspection": "Joyida tekshiruv",
  Inspection: "Tekshiruv",
  "Official source": "Rasmiy manba",
  Official: "Rasmiy",
  "Partner note": "Hamkor izohi",
  Partner: "Hamkor",
  "Venue information": "Turar joy ma'lumoti",
  "First-hand account submitted after a stay.": "Dam olishdan so'ng yuborilgan birinchi shaxs hikoyasi.",
  "Provided by the venue or taken from its own listing.":
    "Turar joy tomonidan berilgan yoki uning e'lonidan olingan.",
  "A structured check by a TrustTrip field partner.":
    "TrustTrip dala hamkori tomonidan tuzilgan tekshiruv.",
  "A public register, park authority, or licensed operator.":
    "Ommaviy reyestr, bog' ma'muriyati yoki litsenziyaga ega operator.",
  "A note supplied by a local tourism partner.": "Mahalliy turizm hamkori bergan izoh.",
  "Charvak & Chimgan": "Charvak va Chimgan",
  Charvak: "Charvak",
  "Beldersay & Amirsoy": "Beldersay va Amirsoy",
  Beldersay: "Beldersay",
  "Ugam & Sukok": "Ugam va Sukok",
  Ugam: "Ugam",
  "Yangiabad & Aktash": "Yangiabad va Aktash",
  Yangiabad: "Yangiabad",
  "Lake shore, mountain ridges, and the Chimgan road.":
    "Ko'l qirg'og'i, tog' tizmalari va Chimgan yo'li.",
  "High valleys, cedar slopes, and ski country.": "Baland vodiylar, sadr yonbag'irlari va chang'i o'lkasi.",
  "Spring water, quiet villages, and forest trails.": "Buloq suvi, sokin qishloqlar va o'rmon yo'llari.",
  "Soviet-era mountain town and the Aktash river valley.":
    "Sovet davridagi tog' shaharchasi va Aktash daryosi vodiysi.",
  "Lake & water": "Ko'l va suv",
  Lake: "Ko'l",
  "Swimming, shoreline walks, and boat afternoons.": "Suzish, qirg'oq bo'ylab sayr va qayiqda dam olish.",
  "Mountain air": "Tog' havosi",
  Mountain: "Tog'",
  "Ridge views, cool nights, and trail access.": "Tizma manzaralari, salqin kechalar va yo'lga chiqish.",
  Ski: "Chang'i",
  "Winter slopes, gear storage, and cosy evenings.": "Qishki yonbag'irlar, jihozlar saqlash va shinam kechalar.",
  "Family friendly": "Oilaviy",
  Family: "Oila",
  "Simple layouts and things for younger travellers.":
    "Oddiy tartib va yosh sayohatchilar uchun qulayliklar.",
  "Camp & hike": "Kamp va piyoda yurish",
  Camping: "Kamping",
  "Tents, firepits, and days on foot.": "Chodirlar, o't o'choqlari va piyoda kunlar.",
  "Saunas, spring water, and slower mornings.": "Saunalar, buloq suvi va shoshilmas tonglar.",
  "Digital detox": "Raqamli detoks",
  Detox: "Detoks",
  "Patchy signal treated as a feature, not a failure.":
    "Zaif aloqa kamchilik emas, afzallik sifatida qabul qilinadi.",
  "Under 500,000 UZS": "500 000 so'mgacha",
  "500,000 – 1,000,000 UZS": "500 000 – 1 000 000 so'm",
  "1,000,000 – 2,000,000 UZS": "1 000 000 – 2 000 000 so'm",
  "2,000,000 UZS and up": "2 000 000 so'm va yuqori",

  // ---------- Facility labels & categories ----------
  "Air conditioning": "Konditsioner",
  "Airport transfer": "Aeroportdan transfer",
  "BBQ area": "Barbekyu maydoni",
  "Best season": "Eng yaxshi fasl",
  Breakfast: "Nonushta",
  "Building type": "Bino turi",
  "Café": "Kafe",
  Connectivity: "Aloqa",
  Extras: "Qo'shimcha",
  "Family rooms": "Oilaviy xonalar",
  Firepit: "O't o'chog'i",
  Fireplace: "Kamin",
  Fishing: "Baliq ovlash",
  Furnishings: "Jihozlar",
  Furniture: "Mebel",
  Garden: "Bog'",
  Heating: "Isitish",
  "Hot showers": "Issiq dush",
  "Hot water": "Issiq suv",
  Interior: "Ichki ko'rinish",
  "Interior finish": "Ichki pardoz",
  Kayaks: "Kayaklar",
  Kitchen: "Oshxona",
  "Lake access": "Ko'lga chiqish",
  "Lake view": "Ko'l manzarasi",
  "Mountain view": "Tog' manzarasi",
  Parking: "To'xtash joyi",
  "Pets allowed": "Uy hayvonlariga ruxsat",
  "Picnic area": "Piknik maydoni",
  Playground: "O'yin maydonchasi",
  "Pool edge": "Hovuz cheti",
  Privacy: "Maxfiylik",
  Restaurant: "Restoran",
  "Road access": "Yo'l kirish",
  "Room match": "Xona mosligi",
  "Room size": "Xona hajmi",
  Sauna: "Sauna",
  Scale: "Hajm",
  "Service type": "Xizmat turi",
  Setting: "Muhit",
  "Ski storage": "Chang'i saqlash",
  Space: "Maydon",
  "Spa treatments": "Spa muolajalari",
  "Spring water": "Buloq suvi",
  "Step-free access": "To'siqsiz kirish",
  "Swimming pool": "Basseyn",
  "Tent pitches": "Chodir joylari",
  "Towels & linen": "Sochiq va choyshab",
  "Trail access": "Yo'lga chiqish",
  "Unit type": "Birlik turi",
  "Washing machine": "Kir yuvish mashinasi",
  "Wi-Fi": "Wi-Fi",
  "Window view": "Deraza manzarasi",
  Workspace: "Ish joyi",
  "Yoga deck": "Yoga maydonchasi",
  Comfort: "Qulaylik",
  Essentials: "Asosiy narsalar",
  Outdoors: "Ochiq havo",
  "Claim:": "Da'vo:",

  // ---------- Facility evidence list ----------
  "No usable evidence yet": "Hozircha foydali dalil yo'q",
  "evidence item": "dalil",
  "evidence items": "dalil",
  "What recent visitors found": "Yaqinda tashrif buyurganlar nima topdi",
  "This evidence is older than 18 months.": "Bu dalil 18 oydan eski.",
  confidence: "ishonch darajasi",
  "Drag to compare the advertised photo with the visitor photo":
    "Reklama suratini tashrifchi surati bilan solishtirish uchun suring",
  "Comparison position": "Taqqoslash holati",
  Advertised: "Reklama",
  "Visitor photo": "Tashrifchi surati",
  "Demo visual aid": "Namunaviy vizual yordam",

  // ---------- Visual signals ----------
  "Visual difference check": "Vizual farq tekshiruvi",
  "Possible visual differences": "Mumkin bo'lgan vizual farqlar",
  "A rules-based demo workflow labels differences worth asking about. It never inspects pixels, identifies fraud, or replaces a human reviewer.":
    "Qoidalarga asoslangan demo jarayon so'rashga arziydigan farqlarni belgilaydi. U pikselni tekshirmaydi, firibgarlikni aniqlamaydi va inson tekshiruvchisini almashtirmaydi.",
  "Running…": "Ishlamoqda…",
  "Run demo check": "Demo tekshiruvni boshlash",
  "AI vision is not configured · DEMO fallback active":
    "AI ko'rish sozlanmagan · DEMO zaxira rejimi faol",
  "The visual check could not complete. The written evidence below is unaffected.":
    "Vizual tekshiruv yakunlanmadi. Quyidagi yozma dalillar o'zgarmaydi.",
  "Running the demo visual check": "Demo vizual tekshiruv bajarilmoqda",
  "Demo result": "Demo natijasi",
  "Demo sample": "Namunaviy demo",
  low: "past",
  medium: "o'rta",

  // ---------- Pitch deck: trust score, AI analysis, rewards ----------
  "Discover. Verify. Share.": "Kashf et. Tasdiqla. Ulash.",
  "Earn points.": "Ball toʻpla.",
  "Let every journey start with trust.": "Har bir sayohat ishonchdan boshlansin.",
  "Search a place…": "Joy qidirish...",
  "Trust Score": "Ishonch balli",
  "Latest verification": "So'nggi tekshiruv",
  "Why this score": "Ball qanday hisoblanadi",
  Freshness: "Yangilik",
  "Source reliability": "Manba ishonchliligi",
  "Photo consistency": "Rasmlar mosligi",
  "Visitor corroboration": "Tashrifchilar tasdig'i",
  "Paid venue plans cannot influence scores.":
    "To'langan tarif rejalari ballga ta'sir qilmaydi.",
  "Unknown is neutral and never penalised.":
    "Noma'lum holat neytral va hech qachon jazolanmaydi.",
  "Expectation vs reality": "Kutilma vs Haqiqat",
  "Advertised photo": "Reklamadagi rasm",
  "Live photo": "Jonli rasm",
  "AI image analysis": "AI rasm tahlili",
  "DEMO MODE": "DEMO REJIM",
  "Possible differences only. No proof.": "Faqat mumkin bo'lgan farqlar. Isbot emas.",
  "Share your experience": "Tajribangizni ulashing",
  "-10% on your next trip": "-10% keyingi safar uchun chegirma",
  "Demo reward preview · pending moderation":
    "Demo mukofot ko'rinishi · moderatsiyani kutmoqda",

  // ---------- Report form ----------
  "Step 1 · The visit": "1-qadam · Tashrif",
  "Where and when": "Qayerda va qachon",
  Destination: "Manzil",
  "Your name": "Ismingiz",
  "e.g. Dilnoza R.": "masalan, Dilnoza R.",
  "Visit date": "Tashrif sanasi",
  "Kind of trip": "Sayohat turi",
  "Step 2 · The reality": "2-qadam · Voqelik",
  "Facility condition": "Qulayliklar holati",
  "Tap the facilities you personally used.": "O'zingiz foydalangan qulayliklarni tanlang.",
  "has": "da",
  "tracked claims.": "ta da'vo kuzatilmoqda.",
  selected: "tanlangan",
  "Advertised:": "Reklama:",
  "Couldn't tell": "Aniqlay olmadim",
  "Optional detail — e.g. indoor pool only, no lake view…":
    "Qo'shimcha izoh — masalan, faqat yopiq basseyn, ko'l manzarasi yo'q…",
  "Step 3 · Your account": "3-qadam · Sizning hisobingiz",
  "The honest version": "Halol bayon",
  "Overall rating": "Umumiy baho",
  "Tap to rate": "Baholash uchun bosing",
  "What changed? What should the next visitor know?":
    "Nima o'zgardi? Keyingi tashrifchi nimalarni bilishi kerak?",
  "The pool in the listing is at the beach club next door. The sauna was excellent. Arrive before dark — the last 2 km is rough gravel.":
    "E'londagi basseyn qo'shni plyaj klubida. Sauna juda yaxshi edi. Qorong'i tushishdan oldin yetib keling — oxirgi 2 km shag'al yo'l.",
  "Minimum 20 characters. Be specific and fair.":
    "Kamida 20 belgi. Aniq va adolatli yozing.",
  "Visitor photos (optional)": "Tashrifchi suratlari (majburiy emas)",
  "3 photos attached": "3 ta surat biriktirilgan",
  "Add photos": "Surat qo'shish",
  "Up to 3 images. Compressed in your browser and stored only on this device.":
    "3 tagacha surat. Brauzerda siqiladi va faqat shu qurilmada saqlanadi.",
  "Upload visitor photos": "Tashrifchi suratlarini yuklash",
  "Remove photo": "Suratni olib tashlash",
  "This is my own honest account of a visit, and I understand this is a demo stored only in my browser. I have not included anyone's private information.":
    "Bu mening tashrifim haqidagi shaxsiy halol hikoyam va bu faqat brauzerimda saqlanadigan demo ekanini tushunaman. Hech kimning shaxsiy ma'lumotini kiritmadim.",
  "Submit report": "Hisobotni yuborish",
  "Demo only · no account · saved locally": "Faqat demo · akkauntsiz · mahalliy saqlanadi",
  "You can attach up to three photos.": "Ko'pi bilan uchta surat biriktirishingiz mumkin.",
  "Only image files can be attached.": "Faqat rasm fayllarini biriktirish mumkin.",
  "Each photo must be under 8 MB.": "Har bir surat 8 MB dan kichik bo'lishi kerak.",
  "That image could not be processed. Try a JPEG or PNG.":
    "Bu rasmni qayta ishlab bo'lmadi. JPEG yoki PNG sinab ko'ring.",
  "Visitor photo uploaded with this demo report": "Bu demo hisobotga yuklangan tashrifchi surati",
  "Uploaded by you · stored only on this device": "Siz yuklagan · faqat shu qurilmada saqlanadi",
  "Report saved on this device": "Hisobot shu qurilmada saqlandi",
  "Thank you — the next traveller owes you one.": "Rahmat — keyingi sayohatchi sizga qarzdor.",
  "Your report for": "Sizning hisobotingiz",
  "is stored locally in this browser. It appears on the destination page and in your report history immediately. This demo has no server, so it is not shared with anyone.":
    "shu brauzerda mahalliy saqlanadi. U darhol manzil sahifasida va hisobotlar tarixingizda ko'rinadi. Bu demoda server yo'q, shuning uchun hech kim bilan bo'lishilmaydi.",
  "Facilities checked": "Tekshirilgan qulayliklar",
  "Photos attached": "Biriktirilgan suratlar",
  "See it on the destination page": "Manzil sahifasida ko'rish",
  "Submit another": "Yana bir hisobot yuborish",
  "Back to explore": "Ko'rishga qaytish",
  "Your reports": "Sizning hisobotlaringiz",

  // ---------- Contributions ----------
  "Your field notes": "Sizning dala yozuvlaringiz",
  "The record you leave": "Siz qoldiradigan",
  "behind.": "yozuv.",
  "Reports submitted in this demo are stored only in this browser. They appear immediately on the destination page and in this history — no account, no server, no sharing.":
    "Bu demoda yuborilgan hisobotlar faqat shu brauzerda saqlanadi. Ular darhol manzil sahifasida va bu tarixda ko'rinadi — akkaunt, server va bo'lishish yo'q.",
  "Local demo storage": "Mahalliy demo xotira",
  "Clearing your browser data removes these reports. Nothing is sent to TRUSTTRIP or to a venue.":
    "Brauzer ma'lumotlarini tozalash bu hisobotlarni o'chiradi. TRUSTTRIP yoki turar joyga hech narsa yuborilmaydi.",
  "Add a report": "Hisobot qo'shish",
  "Reset demo": "Demonni tiklash",
  "Remove all locally saved reports and venue edits?":
    "Mahalliy saqlangan barcha hisobotlar va turar joy tahrirlari o'chirilsinmi?",
  "This cannot be undone. The sample reports in the catalogue are not affected.":
    "Buni qaytarib bo'lmaydi. Katalogdagi namunaviy hisobotlarga ta'sir qilmaydi.",
  "Yes, reset": "Ha, tiklash",
  "Keep my reports": "Hisobotlarimni saqlash",
  "your reports": "hisobotingiz",
  "stays visited": "tashrif buyurilgan joy",
  "facility checks": "qulaylik tekshiruvi",
  "photos attached": "biriktirilgan surat",
  "Saved on this device": "Shu qurilmada saqlangan",
  report: "hisobot",
  reports: "hisobot",
  "No reports on this device yet": "Bu qurilmada hali hisobot yo'q",
  "Visit a stay, then document what matched and what did not. A short, specific report is more useful than a perfect rating.":
    "Biror joyga tashrif buyuring, so'ng nima mos keldi va nima kelmadi, hujjatlashtiring. Qisqa va aniq hisobot mukammal bahodan foydaliroq.",
  "Write your first report": "Birinchi hisobotingizni yozing",
  "For illustration": "Misol uchun",
  "Example contributions": "Namunaviy hissalar",
  "Sample data": "Namunaviy ma'lumot",
  "These example reports show what a useful contribution looks like. They are curated demo content, not reports from real travellers.":
    "Bu namunaviy hisobotlar foydali hissa qanday ko'rinishini ko'rsatadi. Ular tanlangan demo kontent, haqiqiy sayohatchilar hisoboti emas.",
  "Keep the evidence current.": "Dalillarni dolzarb saqlang.",
  "A dated report from this season is worth more than a five-year-old review. Even a small update helps.":
    "Bu fasldagi sanali hisobot besh yillik sharhdan qimmatroq. Hatto kichik yangilanish ham yordam beradi.",
  "Find a stay to review": "Sharh yozish uchun joy toping",
  "Example traveller": "Namunaviy sayohatchi",
  You: "Siz",
  "Saved locally": "Mahalliy saqlangan",
  "Example contribution": "Namunaviy hissa",
  Visited: "Tashrif",
  Submitted: "Yuborilgan",
  "stored only on this device": "faqat shu qurilmada saqlangan",
  "illustrative demo content": "namunaviy demo kontent",

  // ---------- Venue dashboard ----------
  "Venue desk · demo": "Turar joy bo'limi · demo",
  "Keep your claims": "Da'volaringizni",
  "current.": "dolzarb saqlang.",
  "Update your profile, annotate facility claims, and respond to recent visitor evidence. In this demo every edit is saved only in your browser.":
    "Profilingizni yangilang, qulaylik da'volariga izoh bering va so'nggi tashrifchi dalillariga javob bering. Bu demoda har bir tahrir faqat brauzeringizda saqlanadi.",
  "View public listing": "Ommaviy e'lonni ko'rish",
  "Local demo": "Mahalliy demo",
  "Demo venue": "Demo turar joy",
  "open": "ochiq",
  replies: "javob",
  Profile: "Profil",
  "Facility claims": "Qulaylik da'volari",
  "Evidence replies": "Dalillarga javoblar",
  "Venue dashboard sections": "Turar joy paneli bo'limlari",
  "Public profile": "Ommaviy profil",
  "What travellers see": "Sayohatchilar nima ko'radi",
  "Keep the description factual. Claims are shown next to dated evidence, not taken on trust.":
    "Tavsifni faktlarga asoslang. Da'volar sanali dalillar yonida ko'rsatiladi, ishonch bilan qabul qilinmaydi.",
  Description: "Tavsif",
  characters: "belgi",
  "60 minimum": "kamida 60",
  "From price (UZS)": "Boshlang'ich narx (so'm)",
  "Per": "Bir",
  Phone: "Telefon",
  Email: "Elektron pochta",
  Telegram: "Telegram",
  Website: "Veb-sayt",
  "Save profile": "Profilni saqlash",
  "Demo only · stored on this device · no live venue sync":
    "Faqat demo · shu qurilmada saqlanadi · jonli sinxronizatsiya yo'q",
  "Claim register": "Da'volar reyestri",
  "Flag what is seasonal or removed and add context. This does not change the public evidence status; a new visitor or field check does that.":
    "Mavsumiy yoki olib tashlangan narsalarni belgilang va izoh qo'shing. Bu ommaviy dalil holatini o'zgartirmaydi; uni yangi tashrif yoki joyida tekshiruv o'zgartiradi.",
  "saved change": "saqlangan o'zgarish",
  "Currently provided": "Hozir mavjud",
  "The claim is still offered as described.": "Da'vo hali ham tavsiflanganidek taklif etiladi.",
  "Seasonal / limited": "Mavsumiy / cheklangan",
  "Only available in some months or conditions.": "Faqat ayrim oylarda yoki sharoitlarda mavjud.",
  "No longer offered": "Endi taklif etilmaydi",
  "The facility has been removed from the offer.": "Qulaylik taklifdan olib tashlangan.",
  "Optional note for the evidence team (e.g. winter only)":
    "Dalillar jamoasi uchun izoh (masalan, faqat qishda)",
  "Save claim notes": "Da'vo izohlarini saqlash",
  "Public statuses remain unchanged in demo mode.": "Demoda ommaviy holatlar o'zgarmaydi.",
  "Right of reply": "Javob huquqi",
  "Respond to evidence": "Dalillarga javob berish",
  "Acknowledge a finding or explain context. Replies are stored locally in this demo and would be reviewed before publishing in a live product.":
    "Topilmani tan oling yoki vaziyatni izohlang. Javoblar bu demoda mahalliy saqlanadi va jonli mahsulotda chop etishdan oldin ko'rib chiqiladi.",
  "saved reply": "saqlangan javob",
  "saved replies": "saqlangan javob",
  Acknowledge: "Tan olish",
  "Add context": "Izoh qo'shish",
  "Saved": "Saqlangan",
  "Explain the context — dates, renovations, seasonal closures…":
    "Vaziyatni izohlang — sanalar, ta'mirlash, mavsumiy yopilishlar…",
  "Optional note to accompany your acknowledgement": "Tan olishingizga qo'shimcha izoh",
  "Save reply": "Javobni saqlash",
  "Last saved": "Oxirgi saqlash",
  "Not yet": "Hali yo'q",
  "Open issues": "Ochiq masalalar",
  "Preview traveller form": "Sayohatchi shaklini ko'rish",
  "Current status mix": "Joriy holatlar tarkibi",
  "Status is set by evidence, not by the venue. You can respond, but you cannot mark your own claim confirmed.":
    "Holat dalillar bilan belgilanadi, turar joy bilan emas. Siz javob berishingiz mumkin, lekin o'z da'vongizni tasdiqlangan deb belgilay olmaysiz.",
  "Demo desk": "Demo bo'lim",
  "This dashboard is a product preview. Changes never reach a real venue profile or a public evidence record.":
    "Bu panel mahsulot ko'rinishi. O'zgarishlar haqiqiy turar joy profiliga yoki ommaviy dalil yozuviga yetib bormaydi.",
  "Clear this venue's edits": "Bu turar joy tahrirlarini tozalash",
  "Demo toggles": "Demo sozlamalari",
  "Reset all demo data": "Barcha demo ma'lumotlarini tiklash",
  "This clears reports and venue edits.": "Bu hisobotlar va turar joy tahrirlarini tozalaydi.",
  "Clear this venue": "Bu turar joyni tozalash",
  Cancel: "Bekor qilish",
  "Check the highlighted fields before saving.": "Saqlashdan oldin belgilangan maydonlarni tekshiring.",
  "Profile saved on this device. The public demo stays unchanged.":
    "Profil shu qurilmada saqlandi. Ommaviy demo o'zgarmaydi.",
  "The profile could not be saved.": "Profilni saqlab bo'lmadi.",
  "Claim notes saved. A field check is still needed to change public evidence.":
    "Da'vo izohlari saqlandi. Ommaviy dalillarni o'zgartirish uchun joyida tekshiruv kerak.",
  "Claims could not be saved.": "Da'volarni saqlab bo'lmadi.",
  "Response saved locally. In a live product this would be reviewed before publishing.":
    "Javob mahalliy saqlandi. Jonli mahsulotda chop etishdan oldin ko'rib chiqiladi.",
  "The response could not be saved.": "Javobni saqlab bo'lmadi.",
  "Demo changes for this venue were cleared.": "Bu turar joy uchun demo o'zgarishlar tozalandi.",
  "All demo reports and venue edits were cleared on this device.":
    "Barcha demo hisobotlar va turar joy tahrirlari shu qurilmada tozalandi.",

  // ---------- Trust page ----------
  "The method": "Uslub",
  "Trust is a workflow,": "Ishonch — bu jarayon,",
  "not a badge.": "belgi emas.",
  "TRUSTTRIP is built around one idea: a traveller should be able to see what is known, who observed it, when, and what is still uncertain. This page explains the rules we use — and the limits of this demo.":
    "TRUSTTRIP bitta g'oya atrofida qurilgan: sayohatchi nima ma'lum, kim kuzatgan, qachon va nima hali noaniq ekanini ko'rishi kerak. Bu sahifa biz qo'llaydigan qoidalar va demo cheklovlarini tushuntiradi.",
  "Five statuses": "Beshta holat",
  "Source types": "Manba turlari",
  "Visual comparison": "Vizual taqqoslash",
  "Limits": "Cheklovlar",
  "The core promise": "Asosiy va'da",
  "Demo method": "Demo uslubi",
  "Here is what we know. Here is how we know it. Here is what we do not know.":
    "Mana biz bilgan narsa. Mana buni qanday bilamiz. Mana bilmagan narsamiz.",
  "No certainty": "Ishonch yo'q",
  "A photo can suggest a difference. It cannot prove intent.":
    "Surat farqni ko'rsatishi mumkin. U niyatni isbotlay olmaydi.",
  "No silent expiry": "Jimgina eskirish yo'q",
  "Stale evidence is labelled stale, not treated as current.":
    "Eski dalillar eski deb belgilanadi, dolzarb deb qabul qilinmaydi.",
  "Five honest states.": "Beshta halol holat.",
  "A status is not a star rating. It is a statement about the evidence attached to one specific claim at one point in time. A venue can be excellent and still have an unknown sauna or an outdated parking claim.":
    "Holat yulduz bahosi emas. Bu muayyan vaqtda bitta da'voga bog'langan dalil haqidagi bayonot. Turar joy ajoyib bo'lishi mumkin, lekin saunasi noma'lum yoki to'xtash joyi da'vosi eskirgan bo'lishi mumkin.",
  "The same scale used on every stay": "Har bir turar joyda bir xil shkala",
  "See stays with contradicted claims": "Qarama-qarshi da'voli turar joylarni ko'rish",
  Provenance: "Kelib chiqishi",
  "Every record has a source.": "Har bir yozuvning manbasi bor.",
  "A claim without a source is a brochure. We keep five source types visible so you can weigh a first-hand report against a venue statement or a field inspection.":
    "Manbasiz da'vo — bu reklama varaqasi. Biz beshta manba turini ko'rinadigan saqlaymiz, shunda siz birinchi shaxs hisobotini turar joy bayonoti yoki joyida tekshiruv bilan solishtirasiz.",
  "A visitor report is evidence of one stay, not proof about every room, season, or future weekend. We show the date and context so it is not over-read.":
    "Tashrifchi hisoboti bitta tashrif dalili, har bir xona, fasl yoki kelgusi dam olish kuni haqidagi isbot emas. Biz sana va sharoitni ko'rsatamiz, shunda u ortiqcha talqin qilinmaydi.",
  "Show the difference.": "Farqni ko'rsating.",
  "Name the uncertainty.": "Noaniqlikni ayting.",
  "A listing photo and a visitor photo are rarely a controlled experiment. Season, lens, cropping, housekeeping, and renovations all matter. We present them side by side with their dates and a cautious observation — not a verdict.":
    "E'lon surati va tashrifchi surati kamdan-kam nazoratli tajriba bo'ladi. Fasl, obyektiv, kesish, tozalik va ta'mirlash muhim. Biz ularni sanalari va ehtiyotkor kuzatuv bilan yonma-yon ko'rsatamiz — hukm emas.",
  "AI-ready, human-reviewable": "AIga tayyor, inson tekshira oladi",
  "A visual assistant that knows its limits.": "Chegaralarini biladigan vizual yordamchi.",
  "The demo visual workflow compares two images and surfaces possible differences such as framing, furnishing, or building type. It runs without an API key against curated signals — and every result is forced through a safety guard before it reaches the page.":
    "Demo vizual jarayon ikki suratni solishtiradi va ramka, jihoz yoki bino turi kabi mumkin bo'lgan farqlarni ko'rsatadi. U API kalitsiz, tanlangan belgilar bilan ishlaydi va har bir natija sahifaga yetib borishdan oldin xavfsizlik tekshiruvidan o'tadi.",
  "No fraud language": "Firibgarlik so'zlari yo'q",
  "The guard rejects words like fraud, scam, fake, and certainty claims.":
    "Tekshiruv firibgarlik, aldov, soxta va qat'iy ishonch kabi so'zlarni rad etadi.",
  "Confidence is visible": "Ishonch darajasi ko'rinadi",
  "Signals are labelled low or medium confidence — never presented as fact.":
    "Belgilar past yoki o'rta ishonch deb belgilanadi — hech qachon fakt sifatida ko'rsatilmaydi.",
  "Caveats travel with it": "Ogohlantirishlar birga keladi",
  "Angles, seasons, editing, and renovations are named next to each signal.":
    "Burchak, fasl, tahrir va ta'mirlash har bir belgi yonida ko'rsatiladi.",
  "Human review remains": "Inson tekshiruvi saqlanadi",
  "A live provider would need a person to confirm before publishing.":
    "Jonli xizmat chop etishdan oldin inson tasdiqlashini talab qiladi.",
  "No API key": "API kalitsiz",
  "Demo pipeline": "Demo jarayoni",
  "What this demo does not do": "Bu demo nima qilmaydi",
  "Demo boundary": "Demo chegarasi",
  "The limits of a demo": "Demoning cheklovlari",
  "This is a product prototype.": "Bu mahsulot prototipi.",
  "This prototype shows a method, not a live verification service. Reports, photos, and venue profiles are sample data. Nothing here is a fraud finding, a safety guarantee, or a booking contract.":
    "Bu prototip uslubni ko'rsatadi, jonli tekshiruv xizmatini emas. Hisobotlar, suratlar va turar joy profillari namunaviy ma'lumot. Bu yerdagi hech narsa firibgarlik xulosasi, xavfsizlik kafolati yoki bron shartnomasi emas.",

  // ---------- Misc / errors / states ----------
  "404 · Off the map": "404 · Xaritadan tashqarida",
  "This trail doesn't lead anywhere.": "Bu so'qmoq hech qayerga olib bormaydi.",
  "The page may have moved, or the demo link may be incomplete. The destinations are a better place to start.":
    "Sahifa ko'chirilgan yoki demo havolasi to'liq bo'lmasligi mumkin. Manzillardan boshlash yaxshiroq.",
  "Something went sideways": "Nimadir noto'g'ri ketdi",
  "This page hit a rough patch.": "Bu sahifada muammo yuz berdi.",
  "The demo encountered an unexpected error. Nothing was booked or sent. Try the page again, or head back to discovery.":
    "Demoda kutilmagan xatolik yuz berdi. Hech narsa bron qilinmadi yoki yuborilmadi. Sahifani qayta urinib ko'ring yoki kashfiyotga qayting.",
  "Try again": "Qayta urinish",
  "Report a problem": "Muammo haqida xabar berish",
  "Back to Explore": "Ko'rishga qaytish",
  Loading: "Yuklanmoqda",
  "What makes a report useful": "Hisobotni nima foydali qiladi",
  "A real date": "Haqiqiy sana",
  "A report from last month beats a review from three years ago.":
    "O'tgan oydagi hisobot uch yil avvalgi sharhdan yaxshiroq.",
  "The specific claim": "Aniq da'vo",
  "Name the facility you used, not just the overall mood.":
    "Foydalangan qulaylikni ayting, faqat umumiy taassurotni emas.",
  "One honest photo": "Bitta halol surat",
  "A plain photo of the actual room is worth more than a styled one.":
    "Haqiqiy xonaning oddiy surati bezatilgan suratdan qimmatroq.",
  "Room for uncertainty": "Noaniqlikka joy",
  "If you could not check something, say so. “Couldn't tell” is a valid answer.":
    "Agar biror narsani tekshira olmasangiz, ayting. “Aniqlay olmadim” — to'g'ri javob.",
  "Where your report goes": "Hisobotingiz qayerga boradi",
  "This demo has no backend. Saving a report writes it to this browser's local storage, adds it to the destination's visitor reports, and lists it under":
    "Bu demoda backend yo'q. Hisobotni saqlash uni brauzerning mahalliy xotirasiga yozadi, manzilning tashrifchi hisobotlariga qo'shadi va ro'yxatga oladi:",
  ". Clearing site data removes it.": ". Sayt ma'lumotlarini tozalash uni o'chiradi.",
  "Nothing is sent to a venue or published to other devices.":
    "Turar joyga hech narsa yuborilmaydi va boshqa qurilmalarga e'lon qilinmaydi.",
  "Rather see the venue side?": "Turar joy tomonini ko'rishni xohlaysizmi?",
  "The demo dashboard shows how a venue could read its evidence and respond.":
    "Demo panel turar joy o'z dalillarini qanday o'qishi va javob berishini ko'rsatadi.",
  "Open the venue dashboard": "Turar joy panelini ochish",
  "You were there.": "Siz u yerda bo'lgansiz.",
  "Tell us what was real.": "Bizga nima haqiqiy bo'lganini ayting.",
  "A useful report is specific, dated, and fair. Confirm what matched, flag what did not, and leave the brochure language at home.":
    "Foydali hisobot aniq, sanali va adolatli bo'ladi. Nima mos kelganini tasdiqlang, nima kelmaganini belgilang va reklama tilini uyda qoldiring.",
  "Credits & licensing": "Mualliflik va litsenziya",
  "Photo and font credits": "Surat va shrift mualliflari",
  "All photos in this demo are illustrative sources:":
    "Bu demoda barcha suratlar namunaviy manbalardan:",
  "Fonts": "Shriftlar",
  "Typefaces are self-hosted through next/font.": "Shriftlar next/font orqali o'z serverimizda joylashtirilgan.",
};

/** Dynamic strings handled by pattern, applied after exact lookup. */
const patterns: Array<{ re: RegExp; to: string }> = [
  { re: /^(\d+)\s+stays?$/, to: "$1 ta turar joy" },
  { re: /^(\d+)\s+stay\b/, to: "$1 ta turar joy" },
  { re: /^Show (\d+) stay$/, to: "$1 ta turar joyni ko'rsatish" },
  { re: /^Show (\d+) stays$/, to: "$1 ta turar joyni ko'rsatish" },
  { re: /^(\d+) confirmed$/, to: "$1 tasdiqlangan" },
  { re: /^(\d+) to review$/, to: "$1 ta tekshirish kerak" },
  { re: /^(\d+) active$/, to: "$1 ta faol" },
  { re: /^(\d+) report$/, to: "$1 ta hisobot" },
  { re: /^(\d+) reports$/, to: "$1 ta hisobot" },
  { re: /^(\d+) sample reports$/, to: "$1 ta namunaviy hisobot" },
  { re: /^(\d+) sample report$/, to: "$1 ta namunaviy hisobot" },
  { re: /^(\d+) of (\d+) facilities checked$/, to: "$2 ta qulaylikdan $1 tasi tekshirilgan" },
  { re: /^Checked (.+)$/, to: "Tekshirilgan: $1" },
  { re: /^(\d+) evidence items? from (\d+) source types\. Last update (.+)\.$/,
    to: "$1 ta dalil, $2 xil manbadan. So'nggi yangilanish: $3." },
  { re: /^(\d+) claims tracked$/, to: "$1 ta da'vo kuzatilmoqda" },
  { re: /^(\d+) open$/, to: "$1 ta ochiq" },
  { re: /^(\d+) replies$/, to: "$1 ta javob" },
  { re: /^(\d+) selected$/, to: "$1 ta tanlangan" },
  { re: /^(\d+) facility checks$/, to: "$1 ta qulaylik tekshiruvi" },
  { re: /^(\d+) photo$/, to: "$1 ta surat" },
  { re: /^(\d+) photos$/, to: "$1 ta surat" },
  { re: /^Visited (.+)$/, to: "Tashrif: $1" },
  { re: /^Submitted (.+)$/, to: "Yuborilgan: $1" },
  { re: /^Saved (.+)$/, to: "Saqlangan: $1" },
  { re: /^(\d+) min from Tashkent$/, to: "Toshkentdan $1 daqiqa" },
  { re: /^(\d+) hr (\d+) min from Tashkent$/, to: "Toshkentdan $1 soat $2 daqiqa" },
  { re: /^(\d+) \/ 5$/, to: "$1 / 5" },
  { re: /^(\d+) out of 5$/, to: "5 dan $1" },
  { re: /^Step (\d) · (.+)$/, to: "Qadam $1 · $2" },
  { re: /^Last update (.+)$/, to: "So'nggi yangilanish: $1" },
  { re: /^Advertised: (.+)$/, to: "Reklama: $1" },
  { re: /^More in (.+)$/, to: "$1 da ko'proq" },
  { re: /^No demo stay matches “(.+)”\. Try a shorter place name\.$/,
    to: "“$1” ga mos demo turar joy yo'q. Qisqaroq joy nomini sinab ko'ring." },
  { re: /^(\d+)\s+claims need a closer look$/, to: "$1 ta da'vo diqqat bilan ko'rib chiqishni talab qiladi" },
  { re: /^(\d+)\s+claim needs a closer look$/, to: "$1 ta da'vo diqqat bilan ko'rib chiqishni talab qiladi" },
  { re: /^(\d+) saved changes?$/, to: "$1 ta saqlangan o'zgarish" },
  { re: /^(\d+) saved replies$/, to: "$1 ta saqlangan javob" },
  { re: /^(\d+) saved reply$/, to: "$1 ta saqlangan javob" },
  { re: /^(\d+) characters · 60 minimum$/, to: "$1 belgi · kamida 60" },
  { re: /^Per (.+)$/, to: "Bir $1 uchun" },
  { re: /^Weight (\d+)%$/, to: "Vazn $1%" },
  { re: /^Newest evidence is (.+)$/, to: "Eng yangi dalil: $1" },
];

function normalize(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/** Translate one normalised English string; returns null when unknown. */
export function translateKey(key: string): string | null {
  const exact = uz[key];
  if (exact) return exact;
  for (const rule of patterns) {
    if (rule.re.test(key)) return key.replace(rule.re, rule.to);
  }
  return null;
}

export function translateValue(value: string, lang: Lang): string | null {
  if (lang === "en") return null;
  return translateKey(normalize(value));
}

export const UZ_DICTIONARY = uz;
