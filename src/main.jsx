import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Phone,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Globe,
  Sun,
  Moon,
  Monitor,
  Menu,
  X,
  Search,
  Clock3,
  Plus,
  Mail,
  ClipboardList,
  Languages,
  Pill,
  ArrowDown,
  MessageCircle,
} from "lucide-react";
import "@fontsource-variable/inter";
import "@fontsource/noto-sans-devanagari/devanagari-400.css";
import "@fontsource/noto-sans-devanagari/devanagari-700.css";
import "lenis/dist/lenis.css";
import "./style.css";
import store from "./store.json";
import { useMotion } from "./motion";
import { policies, faqs } from "./copy";

const home = location.pathname === "/";
const page = policies.find((p) => "/" + p.slug === location.pathname);
const ids = ["home", "catalogue", "services", "about", "faq", "contact"];
const labels = [
  ["Home", "मुख्यपृष्ठ", "होम"],
  ["Medicines", "औषधे", "दवाइयाँ"],
  ["Services", "सेवा", "सेवाएँ"],
  ["About Us", "आमच्याबद्दल", "हमारे बारे में"],
  ["FAQs", "प्रश्नोत्तरे", "आम सवाल"],
  ["Contact", "संपर्क", "संपर्क"],
];
const languages = ["en", "mr", "hi"];
const lang = React.createContext(0);
function useText() {
  const i = React.useContext(lang);
  return (...translations) => translations[i] ?? translations[0];
}
function Preferences({ changeLanguage }) {
  const locale = React.useContext(lang);
  const t = useText();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "system",
  );
  const Icon = { system: Monitor, light: Sun, dark: Moon }[theme];
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && system.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document.querySelector('meta[name="theme-color"]').content = dark
        ? "#0d2132"
        : "#00886b";
    };
    apply();
    system.addEventListener("change", apply);
    return () => system.removeEventListener("change", apply);
  }, [theme]);
  return (
    <div className="preferences">
      <label className="language">
        <Globe size={17} aria-hidden="true" />
        <span aria-hidden="true">{languages[locale].toUpperCase()}</span>
        <select
          aria-label={t("Language", "भाषा", "भाषा")}
          value={languages[locale]}
          onChange={(e) => changeLanguage(e.target.value)}
        >
          <option value="en" lang="en">
            English
          </option>
          <option value="mr" lang="mr">
            मराठी
          </option>
          <option value="hi" lang="hi">
            हिंदी
          </option>
        </select>
      </label>
      <label className="theme" title={t("Change theme", "थीम बदला", "थीम बदलें")}>
        <Icon size={18} aria-hidden="true" />
        <select
          aria-label={t("Theme", "थीम", "थीम")}
          value={theme}
          onChange={(e) => {
            localStorage.setItem("theme", e.target.value);
            setTheme(e.target.value);
          }}
        >
          <option value="system">{t("System", "सिस्टम", "सिस्टम")}</option>
          <option value="light">{t("Light", "फिकट", "हल्की")}</option>
          <option value="dark">{t("Dark", "गडद", "गहरी")}</option>
        </select>
      </label>
    </div>
  );
}
function Logo() {
  return (
    <a className="logo" href="/#home">
      <img width="44" height="44" src="/mark.svg" alt="" />
      Bpointer<span>Medical</span>
    </a>
  );
}
function Header({ changeLanguage }) {
  const t = useText(),
    [open, set] = useState(false),
    [active, mark] = useState("home");
  useEffect(() => {
    const update = () =>
      mark(
        ids
          .filter(
            (id) =>
              document.getElementById(id)?.getBoundingClientRect().top <= 150,
          )
          .pop() || "home",
      );
    const close = (e) => {
      if (e.key === "Escape") set(false);
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header>
      <div className="wrap flex items-center justify-between">
        <Logo />
        <nav className={open ? "open" : ""}>
          {ids.map((id, i) => (
            <a
              key={id}
              onClick={() => set(false)}
              aria-current={home && active === id ? "location" : undefined}
              href={"/#" + id}
            >
              {t(...labels[i])}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <Preferences changeLanguage={changeLanguage} />
          <Reach kind="phone" className="btn headcall">
            <Phone size={17} />
            {t("Call Store", "फोन करा", "फ़ोन करें")}
          </Reach>
          <button
            className="hamburger"
            aria-label={t("Menu", "मेनू", "मेन्यू")}
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function WhatsApp() {
  return (
    <svg
      width="1.4em"
      height="1.4em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="M4 17a10 10 0 1 1 3 3L2 22Z"
      />
      <path d="M8 6.5q1-.3 1.3.5l1 2.4q.1.4-1 1.6 1 2.2 3.9 3.5l1.2-1.4q.3-.2.8 0l2.5 1.2q.4 2.8-3 3Q8 16 6.5 9.5q-.2-2 1.5-3" />
    </svg>
  );
}
function Reach({ kind, ...props }) {
  const value = store[kind];
  const url = {
    phone: "tel:" + value,
    whatsapp: "https://wa.me/" + value?.replace(/\D/g, ""),
    email: "mailto:" + value,
  };
  return <a href={value ? url[kind] : "/#contact"} {...props} />;
}
function Hero() {
  const t = useText();
  return (
    <section id="home" className="hero">
      <picture>
        <source media="(max-width: 720px)" srcSet="/portrait.webp" />
        <img src="/hero.webp" alt="" fetchPriority="high" />
      </picture>
      <div className="wrap">
        <div className="intro">
          <div className="place">
            <MapPin size={16} />
            {t("Maharashtra, India", "महाराष्ट्र, भारत", "महाराष्ट्र, भारत")}
          </div>
          <h1>
            {t("Your trusted", "आपले विश्वासू", "आपकी भरोसेमंद")}
            <br />
            <em>{t("local pharmacy.", "स्थानिक औषधालय.", "स्थानीय फ़ार्मेसी।")}</em>
          </h1>
          <p>
            {t(
              "Bpointer Medical brings medicines, healthcare essentials and personal care closer to you and your family.",
              "बीपॉइंटर मेडिकलमध्ये आपल्या कुटुंबासाठी औषधे, आरोग्य साधने आणि वैयक्तिक निगेच्या वस्तू एकाच ठिकाणी पहा.",
              "बीपॉइंटर मेडिकल में आपके और आपके परिवार के लिए दवाइयाँ, स्वास्थ्य उपकरण और व्यक्तिगत देखभाल का सामान एक ही जगह पर उपलब्ध हैं।",
            )}
          </p>
          <div className="actions">
            <a className="btn" href="#catalogue">
              {t("Browse Medicines", "औषधे पहा", "दवाइयाँ देखें")}
              <ArrowRight size={19} />
            </a>
            <Reach kind="whatsapp" className="btn outlineBtn">
              <WhatsApp />
              {t("WhatsApp Us", "व्हॉट्सअ‍ॅप", "व्हाट्सऐप करें")}
            </Reach>
          </div>
        </div>
        <a href="#categories" className="scroll">
          <ArrowDown size={16} />
          {t("Scroll to explore", "पुढे पहा", "आगे देखें")}
        </a>
      </div>
    </section>
  );
}
function Catalogue() {
  const t = useText(),
    [cat, choose] = useState(-1),
    [q, query] = useState("");
  const filtered = store.products.filter(
    (p) =>
      (cat === -1 || cat === p.category) &&
      [
        ...p.name,
        ...p.composition,
        p.manufacturer,
        p.strength,
        ...store.categories[p.category],
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const reset = (id = -1) => {
    choose(id);
    query("");
  };
  return (
    <>
      <section id="categories" className="wrap cats">
        <div className="heading">
          <h2>{t("Explore by category", "श्रेणीनुसार पहा", "श्रेणी के अनुसार देखें")}</h2>
          <a href="#catalogue" onClick={() => reset()}>
            {t("View all products", "सर्व उत्पादने", "सभी उत्पाद देखें")}
            <ArrowRight size={18} />
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {store.categories.map((c, i) => (
            <a
              className="tile"
              key={i}
              href="#catalogue"
              onClick={() => reset(i)}
            >
              <img src={"/" + i + ".webp"} width="160" height="160" alt="" />
              {t(...c)}
            </a>
          ))}
        </div>
      </section>
      <section id="catalogue" className="wash">
        <div className="wrap blockPad">
          <h2>
            {t(
              "Medicine & care catalogue",
              "औषधे आणि आरोग्य उत्पादने",
              "दवाइयाँ और देखभाल उत्पाद",
            )}
          </h2>
          <p>
            {t(
              "Sample catalogue only. All product details, images, prices and stock are illustrative and unverified. Confirm in store.",
              "ही नमुना यादी आहे. सर्व तपशील, छायाचित्रे, किंमती आणि साठा अप्रमाणित आहेत. दुकानात खात्री करा.",
              "यह केवल नमूना सूची है। सभी विवरण, तस्वीरें, कीमतें और स्टॉक उदाहरण हैं और सत्यापित नहीं हैं। दुकान पर पुष्टि करें।",
            )}
          </p>
          <label className="search">
            <Search />
            <input
              type="search"
              value={q}
              onChange={(e) => query(e.target.value)}
              placeholder={t(
                "Search by name, composition or manufacturer",
                "नाव, घटक किंवा उत्पादक शोधा",
                "नाम, घटक या निर्माता से खोजें",
              )}
              aria-label={t("Search catalogue", "यादीत शोधा", "सूची में खोजें")}
            />
          </label>
          <div className="filters">
            {[["All", "सर्व", "सभी"], ...store.categories].map((c, i) => (
              <button
                key={i}
                aria-pressed={cat === i - 1}
                onClick={() => choose(i - 1)}
              >
                {t(...c)}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((p) => (
              <Product key={p.name[0]} p={p} />
            ))}
            {!filtered.length && (
              <div>
                <p>
                  {t(
                    "No matching products.",
                    "उत्पादने सापडली नाहीत.",
                    "कोई उत्पाद नहीं मिला।",
                  )}
                </p>
                <button className="btn" onClick={() => reset()}>
                  {t("Reset search", "पुन्हा शोधा", "खोज रीसेट करें")}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
function Rows({ rows }) {
  const t = useText();
  return (
    <dl>
      {rows.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value || t("[Unverified]", "[अप्रमाणित]", "[असत्यापित]")}</dd>
        </div>
      ))}
    </dl>
  );
}
function Product({ p }) {
  const t = useText();
  return (
    <article>
      <div className="flex gap-4 items-center">
        <img
          alt=""
          src={"/" + p.category + ".webp"}
          loading="lazy"
          width="82"
          height="82"
        />
        <div>
          <small>
            {t("Sample", "नमुना", "नमूना")} ·{" "}
            {p.stock
              ? t("In stock", "उपलब्ध", "उपलब्ध")
              : t("Out of stock", "अनुपलब्ध", "स्टॉक में नहीं है")}
          </small>
          <h3>{t(...p.name)}</h3>
        </div>
      </div>
      {p.rx && (
        <strong className="rx">
          {t(
            "Rx · Prescription only",
            "Rx · प्रिस्क्रिप्शन आवश्यक",
            "Rx · डॉक्टर का पर्चा अनिवार्य",
          )}
        </strong>
      )}
      <Rows
        rows={[
          [t("Composition", "घटक", "घटक"), t(...p.composition)],
          [t("Manufacturer", "उत्पादक", "निर्माता"), p.manufacturer],
          [t("Strength", "क्षमता", "मात्रा"), p.strength || "—"],
          [t("Pack size", "पॅक", "पैक का आकार"), p.pack],
          ["MRP", "₹" + p.mrp],
          [t("Selling price", "विक्री किंमत", "बिक्री मूल्य"), "₹" + p.price],
        ]}
      />
    </article>
  );
}
function Story() {
  const t = useText();
  return (
    <>
      <section className="wrap blockPad split" id="services">
        <h2>{t("Pharmacy services", "औषधालय सेवा", "फ़ार्मेसी सेवाएँ")}</h2>
        <div>
          {[
            [
              Pill,
              t(
                "Prescription support",
                "प्रिस्क्रिप्शन सेवा",
                "डॉक्टर के पर्चे से जुड़ी सहायता",
              ),
              t(
                "Bring your valid prescription to the counter for review by a registered pharmacist.",
                "नोंदणीकृत फार्मासिस्टच्या तपासणीसाठी वैध प्रिस्क्रिप्शन दुकानात आणा.",
                "पंजीकृत फ़ार्मासिस्ट से जाँच के लिए डॉक्टर का वैध पर्चा दुकान पर लाएँ।",
              ),
            ],
            [
              ClipboardList,
              t("Stock enquiries", "साठ्याची चौकशी", "स्टॉक की जानकारी"),
              t(
                "Check the exact strength, pack size and current price before your visit.",
                "येण्यापूर्वी औषधाची क्षमता, पॅक आणि किंमत तपासा.",
                "आने से पहले दवा की मात्रा, पैक का आकार और वर्तमान कीमत की पुष्टि करें।",
              ),
            ],
            [
              Languages,
              t(
                "English, Marathi and Hindi",
                "इंग्रजी, मराठी आणि हिंदी",
                "अंग्रेज़ी, मराठी और हिंदी",
              ),
              t(
                "Browse the catalogue and prepare an enquiry in your preferred language.",
                "आपल्या भाषेत यादी पहा आणि चौकशी तयार करा.",
                "अपनी भाषा में सूची देखें और पूछताछ का मसौदा तैयार करें।",
              ),
            ],
          ].map(([Icon, title, desc]) => (
            <div className="service" key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="deep" id="about">
        <div className="wrap blockPad split">
          <div>
            <h2>
              {t(
                "About Bpointer Medical",
                "बीपॉइंटर मेडिकलविषयी",
                "बीपॉइंटर मेडिकल के बारे में",
              )}
            </h2>
            <svg className="mt-5 w-3/4" viewBox="0 0 400 56" aria-hidden="true">
              <path
                className="pulse"
                pathLength="1"
                strokeDasharray="1"
                fill="none"
                stroke="#56e5bb"
                strokeWidth="2.5"
                strokeLinejoin="round"
                d="M0 29H64Q73 9 82 29H101L109 35L119 2L129 53L138 29H155Q172 7 189 29H250Q259 9 268 29H287L295 35L305 2L315 53L324 29H341Q358 7 375 29H400"
              />
            </svg>
            <p>
              {t(
                "We’re a local pharmacy in Maharashtra. Our catalogue helps you plan a visit, from checking a medicine pack to finding everyday essentials for your family.",
                "आम्ही महाराष्ट्रातील स्थानिक औषधालय आहोत. औषधाच्या पॅकपासून कुटुंबाच्या रोजच्या गरजांपर्यंतची माहिती या यादीत पहा.",
                "हम महाराष्ट्र की एक स्थानीय फ़ार्मेसी हैं। दुकान आने से पहले हमारी सूची में दवा के पैक से लेकर परिवार की रोज़मर्रा की ज़रूरतों तक की जानकारी देखें।",
              )}
            </p>
            <p>
              {t(
                "All sales are in store. Staff imagery is illustrative. Bracketed fields are placeholders.",
                "विक्री केवळ दुकानात होते. छायाचित्र प्रातिनिधिक आहे. कंसातील तपशील अप्रमाणित आहेत.",
                "बिक्री केवल दुकान पर होती है। कर्मचारी की तस्वीर उदाहरण है। कोष्ठकों में दी गई जानकारी की पुष्टि बाकी है।",
              )}
            </p>
          </div>
          <Rows
            rows={[
              [
                t(
                  "Registered pharmacist",
                  "नोंदणीकृत फार्मासिस्ट",
                  "पंजीकृत फ़ार्मासिस्ट",
                ),
                store.pharmacist,
              ],
              [
                t("Registration number", "नोंदणी क्रमांक", "पंजीकरण संख्या"),
                store.registration,
              ],
              [
                t(
                  "Drug licence · Form 20",
                  "औषध परवाना · फॉर्म २०",
                  "दवा लाइसेंस · फ़ॉर्म 20",
                ),
                store.licence20,
              ],
              [
                t(
                  "Drug licence · Form 21",
                  "औषध परवाना · फॉर्म २१",
                  "दवा लाइसेंस · फ़ॉर्म 21",
                ),
                store.licence21,
              ],
              ["GSTIN", store.gstin],
            ]}
          />
        </div>
      </section>
      <section className="wrap blockPad split" id="faq">
        <h2>
          {t(
            "Frequently asked questions",
            "नेहमीचे प्रश्न",
            "अक्सर पूछे जाने वाले सवाल",
          )}
        </h2>
        <div>
          {faqs.map(([q, a], i) => (
            <details key={i}>
              <summary>
                {t(...q)}
                <Plus />
              </summary>
              <p>{t(...a)}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
function Contact() {
  const t = useText(),
    [draft, set] = useState("");
  function prepare(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    set(form.get("name").trim() + " — " + form.get("message").trim());
  }
  return (
    <section id="contact" className="wash">
      <div className="wrap split blockPad">
        <div>
          <h2>
            {t(
              "Visit or contact us",
              "भेट द्या किंवा संपर्क करा",
              "दुकान पर आएँ या संपर्क करें",
            )}
          </h2>
          <p>
            {t(
              "Check store details before travelling. Unverified contact channels are inactive.",
              "येण्यापूर्वी दुकानाचे तपशील तपासा. अप्रमाणित संपर्क पर्याय बंद आहेत.",
              "आने से पहले दुकान की जानकारी जाँच लें। असत्यापित संपर्क विकल्प बंद हैं।",
            )}
          </p>
          {[
            [MapPin, t("Address", "पत्ता", "पता"), "address"],
            [Clock3, t("Opening hours", "दुकानाची वेळ", "खुलने का समय"), "hours"],
            [Phone, t("Phone", "फोन", "फ़ोन"), "phone"],
            [MessageCircle, "WhatsApp", "whatsapp"],
            [Mail, t("Email", "ईमेल", "ईमेल"), "email"],
          ].map(([Icon, label, key]) => (
            <div className="info" key={key}>
              <Icon size={20} />
              <b>{label}</b>
              {store[key] && !["hours", "address"].includes(key) ? (
                <Reach kind={key}>{store[key]}</Reach>
              ) : (
                store[key] || t("[Unverified]", "[अप्रमाणित]", "[असत्यापित]")
              )}
            </div>
          ))}
          <a
            className="map"
            target="_blank"
            rel="noreferrer"
            href={
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(store.address || "Maharashtra, India")
            }
          >
            {store.address
              ? t(
                  "Store on Google Maps",
                  "गूगल नकाशावर दुकान",
                  "गूगल मैप्स पर दुकान देखें",
                )
              : t(
                  "Maharashtra on Google Maps · region only",
                  "गूगल नकाशावर महाराष्ट्र · फक्त प्रदेश",
                  "गूगल मैप्स पर महाराष्ट्र · केवल क्षेत्र",
                )}
            <ArrowUpRight size={17} />
          </a>
        </div>
        <form onSubmit={prepare} onChange={() => set("")}>
          <h3>{t("General enquiry", "सामान्य चौकशी", "सामान्य पूछताछ")}</h3>
          <p>
            {t(
              "Do not include medical or prescription details. This form prepares a local draft only.",
              "वैद्यकीय माहिती किंवा प्रिस्क्रिप्शन देऊ नका. येथे फक्त मसुदा तयार होतो.",
              "चिकित्सा या पर्चे की जानकारी न दें। यह फ़ॉर्म केवल आपके डिवाइस पर मसौदा तैयार करता है।",
            )}
          </p>
          <label>
            {t("Name", "नाव", "नाम")}
            <input
              required
              name="name"
              maxLength="60"
              pattern=".*\S.*"
              autoComplete="name"
            />
          </label>
          <label>
            {t("Message", "संदेश", "संदेश")}
            <textarea
              name="message"
              required
              maxLength="500"
              rows="3"
              onInput={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim()
                    ? ""
                    : t("Enter a message", "संदेश लिहा", "संदेश लिखें"),
                )
              }
            />
          </label>
          <button className="btn">
            {t("Prepare enquiry", "मसुदा तयार करा", "मसौदा तैयार करें")}
            <ArrowRight size={18} />
          </button>
          {draft && (
            <div role="status">
              <p>{draft}</p>
              {store.email ? (
                <a
                  className="map"
                  href={
                    "mailto:" +
                    store.email +
                    "?subject=Enquiry&body=" +
                    encodeURIComponent(draft)
                  }
                >
                  {t("Open email app", "ईमेल उघडा", "ईमेल ऐप खोलें")}
                </a>
              ) : (
                t(
                  "Not sent. Store email is unverified. Copy this draft for your visit.",
                  "पाठवलेले नाही. ईमेल अप्रमाणित आहे. भेटीसाठी मसुदा कॉपी करा.",
                  "संदेश भेजा नहीं गया। दुकान का ईमेल असत्यापित है। दुकान पर दिखाने के लिए मसौदा कॉपी करें।",
                )
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
function Site({ changeLanguage, locale }) {
  const t = useText();
  useMotion(home, locale);
  useEffect(() => {
    document.documentElement.lang = languages[locale] + "-IN";
    document.title =
      (page
        ? t(...page.title)
        : t(
            "Local Pharmacy in Maharashtra",
            "महाराष्ट्रातील औषधालय",
            "महाराष्ट्र में स्थानीय फ़ार्मेसी",
          )) +
      " | " +
      store.name;
  }, [locale]);
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#main">
        {t("Skip to content", "मुख्य भाग", "मुख्य सामग्री पर जाएँ")}
      </a>
      <Header changeLanguage={changeLanguage} />
      <main id="main">
        {home ? (
          <>
            <Hero />
            <Catalogue />
            <Story />
            <Contact />
          </>
        ) : (
          <section className="wrap blockPad policy">
            <h1>{page ? t(...page.title) : "404"}</h1>
            {page?.body.map((pair, i) => (
              <p key={i}>{t(...pair)}</p>
            ))}
            <a className="btn" href="/">
              {t("Back home", "मुख्यपृष्ठ", "होम पर लौटें")}
            </a>
          </section>
        )}
      </main>
      <footer className="wrap">
        <Logo />
        <div className="flex gap-5 flex-wrap">
          {policies.map((p) => (
            <a key={p.slug} href={"/" + p.slug}>
              {t(...p.title)}
            </a>
          ))}
        </div>
        <small>
          © {new Date().getFullYear()} {store.name} ·{" "}
          {t(
            "Maharashtra, India · Information only. No online sales.",
            "महाराष्ट्र, भारत · फक्त माहितीसाठी. ऑनलाइन विक्री नाही.",
            "महाराष्ट्र, भारत · केवल जानकारी के लिए। ऑनलाइन बिक्री नहीं होती।",
          )}
        </small>
      </footer>
      <aside>
        <Reach kind="whatsapp" aria-label="WhatsApp">
          <WhatsApp />
        </Reach>
        <Reach
          kind="phone"
          aria-label={t("Call store", "फोन करा", "दुकान पर फ़ोन करें")}
        >
          <Phone size={21} />
        </Reach>
      </aside>
    </>
  );
}
function App() {
  const [locale, set] = useState(() =>
    Math.max(0, languages.indexOf(localStorage.getItem("language"))),
  );
  function changeLanguage(code) {
    localStorage.setItem("language", code);
    set(languages.indexOf(code));
  }
  return (
    <lang.Provider value={locale}>
      <Site changeLanguage={changeLanguage} locale={locale} />
    </lang.Provider>
  );
}
createRoot(document.getElementById("root")).render(<App />);
