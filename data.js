// ASTURE · xogta go'an: takhasusyada, qiimaha, su'aalaha, waddammada
export const SPECS = [
  { id: "men", ic: "men", c: "#087F8C", name: { so: "Caafimaadka ragga", en: "Men's Health" },
    desc: { so: "Daryeel qarsoodi ah oo ku saabsan galmada, hormoonnada iyo taranka ragga.", en: "Confidential care for men's sexual, hormonal and reproductive health." },
    items: { so: ["Kacsi la'aan (ED)", "Biyo-bax degdeg ah", "Biyo-bax daahay", "Rabitaan yar", "Dhalmada ragga", "Hormoonnada", "Caafimaadka qanjirka prostate-ka"],
             en: ["Erectile dysfunction", "Premature ejaculation", "Delayed ejaculation", "Low sexual desire", "Male fertility", "Hormonal health", "Prostate health"] } },
  { id: "women", ic: "women", c: "#C2477A", name: { so: "Caafimaadka dumarka", en: "Women's Health" },
    desc: { so: "Caafimaadka taranka, caadada, dhalmada iyo hormoonnada dumarka.", en: "Gynecological, menstrual, fertility and hormonal health." },
    items: { so: ["Dhibaatooyinka xubnaha taranka", "Caafimaadka caadada", "Gooyska caadada (menopause)", "Caafimaadka taranka", "Dhalmo", "Xanuun galmada", "Hormoonnada"],
             en: ["Gynecological concerns", "Menstrual health", "Menopause", "Reproductive health", "Fertility", "Sexual pain", "Hormonal health"] } },
  { id: "sexual", ic: "heart", c: "#7A5AF8", name: { so: "Caafimaadka galmada", en: "Sexual Health" },
    desc: { so: "Dhibaatooyinka galmada, walwalka, xanuunka iyo cudurrada galmada.", en: "Sexual dysfunction, anxiety, pain, desire and STIs." },
    items: { so: ["Dhibaatooyinka galmada", "Walwalka galmada", "Xanuun galmada", "Rabitaanka galmada", "Caafimaadka galmada guud", "Cudurrada galmada lagu kala qaado (STI)"],
             en: ["Sexual dysfunction", "Sexual anxiety", "Sexual pain", "Sexual desire", "Sexual wellness", "Sexually transmitted infections"] } },
  { id: "repro", ic: "repro", c: "#38B8AE", name: { so: "Caafimaadka taranka", en: "Reproductive Health" },
    desc: { so: "Dhalmada, qorsheynta qoyska iyo diyaargarowga uurka.", en: "Fertility, family planning and preconception care." },
    items: { so: ["Dhalmo", "Qorsheynta qoyska", "Taranka ragga", "Taranka dumarka", "La-tashi ka hor uurka"],
             en: ["Fertility", "Family planning", "Male reproductive health", "Female reproductive health", "Preconception counseling"] } },
  { id: "fertility", ic: "seed", c: "#E08A1E", name: { so: "Dhalmo la'aan & dhalmo", en: "Fertility" },
    desc: { so: "Baaritaanka iyo talada lammaanaha raba carruur.", en: "Assessment and guidance for couples trying to conceive." },
    items: { so: ["Baaritaanka dhalmada", "Wakhtiga ugxan-sii-deynta", "Tayada shahwada", "Talo nololeed"], en: ["Fertility assessment", "Ovulation timing", "Semen quality", "Lifestyle guidance"] } },
  { id: "couples", ic: "couple", c: "#D9534F", name: { so: "Caafimaadka lammaanaha", en: "Couples Health" },
    desc: { so: "Xiriirka, isu-dhowaanshaha iyo wada-hadalka lammaanaha.", en: "Relationships, intimacy and communication." },
    items: { so: ["Dhibaatooyinka xiriirka", "Dhibaatooyinka isu-dhowaanshaha", "Wada-hadalka", "La-tashiga lammaanaha", "Waxbarasho ka hor guurka"],
             en: ["Relationship concerns", "Intimacy difficulties", "Communication", "Couples counseling", "Premarital health education"] } },
  { id: "urology", ic: "drop", c: "#2F6FDB", name: { so: "Kaadi-mareenka (Urology)", en: "Urology" },
    desc: { so: "Kalyaha, kaadi-haysta iyo xubnaha taranka ragga.", en: "Kidneys, bladder and male reproductive organs." },
    items: { so: ["Caabuqa kaadi-mareenka", "Prostate", "Dhagxaanta kalyaha"], en: ["Urinary infections", "Prostate", "Kidney stones"] } },
  { id: "gyn", ic: "flower", c: "#B5487A", name: { so: "Cudurrada dumarka (Gynecology)", en: "Gynecology" },
    desc: { so: "Ilmo-galeenka, ugxan-sideenka iyo caabuqyada.", en: "Uterus, ovaries and infections." },
    items: { so: ["Caabuqyada", "PCOS", "Fibroids", "Dhiig-bax aan caadi ahayn"], en: ["Infections", "PCOS", "Fibroids", "Abnormal bleeding"] } },
  { id: "andro", ic: "shield", c: "#0B6E79", name: { so: "Andrology", en: "Andrology" },
    desc: { so: "Hormoonnada iyo taranka ragga.", en: "Male hormones and reproduction." },
    items: { so: ["Testosterone hooseeya", "Dhalmo la'aanta ragga", "Varicocele"], en: ["Low testosterone", "Male infertility", "Varicocele"] } },
  { id: "psych", ic: "mind", c: "#5B7083", name: { so: "Cilmi-nafsiga & galmada", en: "Psychology & Psychosexual Therapy" },
    desc: { so: "Walwalka, culeyska xiriirka iyo daryeelka shucuurta.", en: "Anxiety, relationship stress and emotional wellbeing." },
    items: { so: ["Walwalka galmada", "Culeyska xiriirka", "La-tashi cilmi-nafsi-galmo", "Caafimaadka shucuurta"],
             en: ["Sexual anxiety", "Relationship stress", "Psychosexual counseling", "Emotional wellbeing"] } },
];
export const SPEC = (id) => SPECS.find((s) => s.id === id);

// Qiimaha caadiga ah (admin-ku wuu beddeli karaa) · USD
export const PRICES = { text: 5, audio: 7, video: 10, extended: 15, couples: 20 };
export const TYPES = ["text", "audio", "video", "extended", "couples"];
export const TYPE_IC = { text: "chat", audio: "phone", video: "video", extended: "clock", couples: "couple" };
export const COMMISSION = 30; // % ASTURE · dhakhtarka 70%

export const COUNTRIES = ["Somalia", "Somaliland", "Puntland", "Kenya", "Ethiopia", "Djibouti", "UAE", "Saudi Arabia", "Qatar", "UK", "Sweden", "Norway", "Netherlands", "Germany", "USA", "Canada", "Other"];
export const LANGS = ["Soomaali", "English", "Arabic", "Swahili", "Amharic"];
export const PAY_METHODS = [
  { id: "evc", name: "EVC Plus", hint: "61 / 77", live: true },
  { id: "zaad", name: "Zaad", hint: "63", live: true },
  { id: "sahal", name: "Sahal", hint: "90", live: true },
  { id: "edahab", name: "eDahab", hint: "62 / 65", live: false },
  { id: "card", name: "Visa / Mastercard", hint: "", live: true },
];

export const FAQ = [
  { q: { so: "Ma qarsoodi baa?", en: "Is it confidential?" },
    a: { so: "Haa. Xogtaada caafimaad waxaa arka adiga iyo dhakhtarkaaga oo keliya. Magac kale ayaad isticmaali kartaa, wicitaanadana looma duubo.", en: "Yes. Only you and your treating doctor can see your health information. You can use a display name and calls are never recorded." } },
  { q: { so: "Dhakhaatiirta ma la xaqiijiyay?", en: "Are the doctors verified?" },
    a: { so: "Dhakhtar kasta wuxuu soo gudbiyaa shahaadadiisa iyo shatigiisa. Sarkaal xaqiijin ayaa hubiya ka hor inta uusan ballamo helin.", en: "Every doctor submits their degree and license. A verification officer reviews them before the doctor can receive bookings." } },
  { q: { so: "Sideen u bixiyaa?", en: "How do I pay?" },
    a: { so: "EVC Plus, Zaad, Sahal ama kaarka bangiga (Visa/Mastercard). Lacag-bixinta waxaa lagu xaqiijiyaa server-ka.", en: "EVC Plus, Zaad, Sahal or bank card (Visa/Mastercard). Payments are verified on our server." } },
  { q: { so: "Haddii aan joojiyo ballanta?", en: "What if I cancel?" },
    a: { so: "Haddii aad joojiso 12 saacadood ka hor, lacagta waa laguu celinayaa. Waqtiga sidoo kale waad beddeli kartaa.", en: "Cancel at least 12 hours before for a refund. You can also reschedule." } },
  { q: { so: "Ma u isticmaali karaa xaalad degdeg ah?", en: "Can I use it in an emergency?" },
    a: { so: "Maya. ASTURE ma aha adeeg gurmad degdeg ah. Xaalad degdeg ah, tag isbitaalka kuugu dhow.", en: "No. ASTURE is not an emergency service. In an emergency, go to the nearest hospital." } },
  { q: { so: "Da'da ugu yar?", en: "Minimum age?" },
    a: { so: "18 sano.", en: "18 years." } },
];

// Maqaallada: kaliya kuwa dib-u-eegis caafimaad soo maray ayaa la daabacaa (admin)
export const ARTICLES_SEED = [];

// 10 astaan TUSAALE ah (DEMO): ma aha dhakhaatiir dhab ah, shahaado dhabna ma laha.
// Website-ka dhabta ah waxay ka muuqdaan oo keliya inta aan dhakhaatiir xaqiijisan jirin, mana la ballansan karo.
const H = (tz, s = "09:00", e = "21:00", d = [0, 1, 2, 3, 4, 6]) => ({ tz, days: d, start: s, end: e, slot: 30 });
const DD = (id, name, gender, specs, langs, country, years, prices, types, hours, bio) => ({ id, name, gender, specs, langs, country, years, prices, types, hours, status: "verified", demo: true, photo: `av-${id}.svg`,
  degree: { so: "Astaan tusaale ah", en: "Demonstration profile" }, university: "—", bio });
export const DEMO_DOCTORS = [
  DD("demo_01", "Dr. Hodan Cabdi", "female", ["women", "gyn", "repro"], ["Soomaali", "English"], "Somalia", 11, { text: 5, audio: 7, video: 10, extended: 15, couples: 20 }, ["text", "audio", "video", "extended"], H("Africa/Mogadishu"), { so: "Tusaale: dhakhtarad ku takhasustay caafimaadka dumarka iyo caadada.", en: "Demo: women's and menstrual health." }),
  DD("demo_02", "Dr. Axmed Nuur", "male", ["men", "andro", "sexual"], ["Soomaali", "Arabic"], "Somaliland", 9, { text: 5, audio: 7, video: 10, extended: 15, couples: 20 }, ["text", "audio", "video"], H("Africa/Mogadishu", "10:00", "22:00"), { so: "Tusaale: caafimaadka ragga, hormoonnada iyo galmada.", en: "Demo: men's, hormonal and sexual health." }),
  DD("demo_03", "Dr. Faadumo Yuusuf", "female", ["fertility", "repro", "women"], ["Soomaali", "English", "Swahili"], "Kenya", 14, { text: 6, audio: 8, video: 12, extended: 18, couples: 22 }, ["text", "audio", "video", "extended", "couples"], H("Africa/Nairobi"), { so: "Tusaale: dhalmada iyo qorsheynta qoyska.", en: "Demo: fertility and family planning." }),
  DD("demo_04", "Dr. Cali Warsame", "male", ["urology", "men"], ["Soomaali", "English"], "UK", 16, { text: 8, audio: 10, video: 15, extended: 22, couples: 25 }, ["text", "video", "extended"], H("Europe/London", "08:00", "18:00", [1, 2, 3, 4, 5]), { so: "Tusaale: kaadi-mareenka iyo prostate-ka.", en: "Demo: urology and prostate health." }),
  DD("demo_05", "Sahra Maxamed, MSc Psych", "female", ["psych", "couples", "sexual"], ["Soomaali", "English"], "Sweden", 8, { text: 6, audio: 8, video: 10, extended: 15, couples: 20 }, ["text", "audio", "video", "couples"], H("Europe/Stockholm", "09:00", "19:00", [1, 2, 3, 4, 6]), { so: "Tusaale: cilmi-nafsiga, walwalka iyo xiriirka lammaanaha.", en: "Demo: psychology, anxiety and couples counselling." }),
  DD("demo_06", "Dr. Ismaaciil Jaamac", "male", ["sexual", "men", "psych"], ["Soomaali", "Arabic", "English"], "UAE", 12, { text: 7, audio: 9, video: 12, extended: 18, couples: 22 }, ["text", "audio", "video"], H("Asia/Dubai", "12:00", "23:00"), { so: "Tusaale: dhibaatooyinka galmada iyo walwalka.", en: "Demo: sexual dysfunction and anxiety." }),
  DD("demo_07", "Dr. Ayaan Xasan", "female", ["gyn", "women", "fertility"], ["Soomaali", "Amharic", "English"], "Ethiopia", 10, { text: 5, audio: 7, video: 10, extended: 15, couples: 20 }, ["text", "audio", "video"], H("Africa/Addis_Ababa"), { so: "Tusaale: cudurrada dumarka iyo PCOS.", en: "Demo: gynecology and PCOS." }),
  DD("demo_08", "Dr. Maxamuud Faarax", "male", ["repro", "fertility", "andro"], ["Soomaali", "English"], "Djibouti", 7, { text: 5, audio: 7, video: 9, extended: 14, couples: 18 }, ["text", "audio", "video", "couples"], H("Africa/Djibouti"), { so: "Tusaale: taranka ragga iyo dhalmada lammaanaha.", en: "Demo: male reproductive health and couple fertility." }),
  DD("demo_09", "Dr. Nasra Cumar", "female", ["women", "sexual", "couples"], ["Soomaali", "English"], "USA", 13, { text: 10, audio: 12, video: 15, extended: 25, couples: 30 }, ["text", "video", "extended", "couples"], H("America/New_York", "09:00", "20:00", [1, 2, 3, 4, 5, 6]), { so: "Tusaale: caafimaadka dumarka iyo isu-dhowaanshaha lammaanaha.", en: "Demo: women's health and couple intimacy." }),
  DD("demo_10", "Dr. Yuusuf Aadan", "male", ["urology", "sexual", "men"], ["Soomaali", "English", "Arabic"], "Saudi Arabia", 15, { text: 6, audio: 8, video: 11, extended: 16, couples: 20 }, ["text", "audio", "video", "extended"], H("Asia/Riyadh", "14:00", "23:30"), { so: "Tusaale: cudurrada galmada lagu kala qaado (STI) iyo kaadi-mareenka.", en: "Demo: STIs and urology." }),
];

// Qoraallo waxbarasho oo DRAFT ah: lama daabaco ilaa dhakhtar dib u eego (admin → Waxbarasho)
export const ARTICLE_DRAFTS = [
  { cat: "men", title: { so: "Kacsi la'aanta (ED): maxay tahay, goormaad dhakhtar la tashanaysaa?", en: "Erectile dysfunction: what it is and when to see a doctor" },
    body: { so: "Kacsi la'aantu (erectile dysfunction) waa marka ninku si joogto ah u waayo kacsi ku filan galmada. Waa arrin caadi ah, gaar ahaan marka da'du korodho, mana aha wax laga xishoodo.\n\nSababaha caadiga ah waxaa ka mid ah: sonkorowga, dhiig-karka, kolestaroolka, sigaarka, miisaanka badan, walwalka iyo niyad-jabka, iyo daawooyin qaarkood.\n\nGoorma la tashanaysaa dhakhtar?\n• Haddii dhibaatadu socotay in ka badan dhowr toddobaad\n• Haddii ay la socoto xanuun, ama aad qabto sonkorow ama cudur wadne\n• Haddii ay saameyn ku yeelatay kalsoonidaada ama xiriirkaaga\n\nHa isticmaalin daawooyin aan dhakhtar kuu qorin. Qaar ka mid ah waxay khatar ku yihiin dadka qaata daawooyinka wadnaha.\n\nKacsi la'aantu mararka qaar waa calaamad hore oo cudur wadne ama sonkorow ah, sidaas darteed baaritaanku waa muhiim.",
            en: "Erectile dysfunction (ED) is a persistent difficulty getting or keeping an erection firm enough for sex. It is common, especially with age, and nothing to be ashamed of.\n\nCommon causes include diabetes, high blood pressure, high cholesterol, smoking, excess weight, stress or depression, and some medicines.\n\nWhen to see a doctor:\n• If it has lasted more than a few weeks\n• If you also have pain, diabetes or heart disease\n• If it affects your confidence or relationship\n\nDon't take medicines that were not prescribed for you; some are dangerous with heart medication.\n\nED can be an early sign of heart disease or diabetes, so an assessment matters." } },
  { cat: "women", title: { so: "Caadada aan joogtada ahayn: goorma ayay walaac leedahay?", en: "Irregular periods: when should you worry?" },
    body: { so: "Wareegga caadadu badanaa waa 21 ilaa 35 maalmood. Isbeddel yar waa caadi, gaar ahaan sannadaha ugu horreeya caadada iyo ka hor gooyska caadada.\n\nSababaha caadiga ah: walwal, isbeddel miisaan, PCOS, dhibaatooyinka qanjirka thyroid-ka, uur, iyo naas-nuujin.\n\nLa tasho dhakhtar haddii:\n• Caadadu ay kaa maqnaato 3 bilood oo isku xiga (oo aadan uur lahayn)\n• Dhiig-baxu aad u badan yahay (suuf/pad saacad kasta)\n• Dhiig ka yimaado inta u dhexeysa caadada ama galmada kadib\n• Xanuun daran\n\nDhiig-bax aad u badan oo la socda dawakhaad ama neef-qabatin waa xaalad degdeg ah: tag isbitaalka.",
            en: "A typical cycle is 21–35 days. Some variation is normal, especially in the first years of periods and before menopause.\n\nCommon causes: stress, weight change, PCOS, thyroid problems, pregnancy and breastfeeding.\n\nSee a doctor if:\n• You miss periods for 3 months in a row (and are not pregnant)\n• Bleeding is very heavy (soaking a pad every hour)\n• You bleed between periods or after sex\n• You have severe pain\n\nVery heavy bleeding with dizziness or breathlessness is an emergency: go to hospital." } },
  { cat: "sexual", title: { so: "Cudurrada galmada lagu kala qaado (STI): calaamadaha iyo baaritaanka", en: "Sexually transmitted infections: signs and testing" },
    body: { so: "Cudurrada galmada lagu kala qaado (STI) inta badan calaamado ma laha, sidaas darteed baaritaanku waa habka kaliya ee lagu ogaado.\n\nCalaamadaha laga yaabo: dheecaan aan caadi ahayn, xanuun ama gubasho kaadida, nabarro ama finan xubnaha taranka, iyo xanuun caloosha hoose.\n\nMaxaad samaynaysaa?\n• La tasho dhakhtar si qarsoodi ah, kana warran calaamadahaaga\n• Ha isticmaalin antibiyootig aan lagu qorin: waxay keeni kartaa iska-caabin\n• Isticmaal kondom si aad u yareyso khatarta\n\nInta badan STI-yada waa la daaweyn karaa, qaarna waa la maareyn karaa. Hore u baaritaanku wuxuu ka hortagaa dhibaatooyin sida dhalmo la'aan.",
            en: "Most sexually transmitted infections (STIs) have no symptoms, so testing is the only way to know.\n\nPossible signs: unusual discharge, pain or burning when urinating, sores or bumps on the genitals, and lower abdominal pain.\n\nWhat to do:\n• Talk to a doctor confidentially about your symptoms\n• Don't take antibiotics that weren't prescribed; this can cause resistance\n• Use condoms to reduce risk\n\nMost STIs are treatable and others are manageable. Early testing prevents complications such as infertility." } },
  { cat: "fertility", title: { so: "Dhalmo la'aan: goorma ayaa lammaanuhu is baaraan?", en: "Infertility: when should a couple get checked?" },
    body: { so: "Dhalmo la'aan waxaa la yiraahdaa marka lammaanuhu ay isku dayaan uur sannad (galmo joogto ah, ilaalin la'aan) uurna uusan dhicin. Haddii haweeneydu ka weyn tahay 35 sano, waa lix bilood kadib.\n\nDhalmo la'aantu waxay ka iman kartaa ninka, haweeneyda, ama labadaba. Sidaas darteed labada lammaane waa in la wada baaraa.\n\nWaxyaabaha caawin kara: miisaan caafimaad leh, joojinta sigaarka, yareynta walwalka, iyo ogaanshaha maalmaha ugxan-sii-deynta.\n\nLa tasho dhakhtar goor hore haddii caadadu aysan joogto ahayn, haddii lagu qalay xubnaha taranka, ama ninku qabo dhibaato xagga shahwada ah.",
            en: "Infertility is when a couple has tried to conceive for a year (regular unprotected sex) without pregnancy, or six months if the woman is over 35.\n\nCauses can involve the man, the woman or both, so both partners should be assessed.\n\nHelpful steps: a healthy weight, stopping smoking, reducing stress and knowing your fertile days.\n\nSee a doctor earlier if periods are irregular, there has been surgery on the reproductive organs, or there are known semen problems." } },
];
