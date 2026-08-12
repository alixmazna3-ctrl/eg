import { useI18n } from "./I18nContext.jsx";

export default function Footer() {
  const { t, lang, setLang } = useI18n();
  const scrollTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); };

  const social = [
    { url: "https://instagram.com/egoscode", icon: "fa-brands fa-instagram", glow: "social-icon-instagram" },
    { url: "https://www.facebook.com/profile.php?id=61592553782803", icon: "fa-brands fa-facebook", glow: "social-icon-facebook" },
    { url: "https://t.me/E_1_code", icon: "fa-brands fa-telegram", glow: "social-icon-telegram" },
    { url: "mailto:egocode48@gmail.com", icon: "fa-solid fa-envelope", glow: "social-icon-email" },
  ];

  const langs = [
    { code: "en", label: "EN" },
    { code: "ar", label: "AR" },
    { code: "fr", label: "FR" },
  ];

  return (
    <footer className="relative w-full bg-egos-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="text-center md:text-left">
            <img src="/images/logo.jpg" alt="EGOS CODE" className="object-contain max-h-[40px] w-auto mb-4 mx-auto md:mx-0" />
            <p className="text-white/40 text-sm">{t("footer.copyright")}</p>
          </div>
          <div className="text-center">
            <h4 className="text-white/60 text-sm font-semibold mb-4 uppercase tracking-wider">{t("footer.quickLinks")}</h4>
            <div className="flex justify-center gap-6">
              <button onClick={() => scrollTo("hero")} className="text-white/50 hover:text-egos-cyan transition-colors text-sm">{t("nav.home")}</button>
              <button onClick={() => scrollTo("services")} className="text-white/50 hover:text-egos-cyan transition-colors text-sm">{t("nav.services")}</button>
              <button onClick={() => scrollTo("contact")} className="text-white/50 hover:text-egos-cyan transition-colors text-sm">{t("nav.contact")}</button>
            </div>
          </div>
          <div className="text-center md:text-right">
            <div className="flex justify-center md:justify-end gap-4 mb-4">
              {social.map((l, i) => (
                <a key={i} href={l.url} target={l.url.startsWith("mailto") ? undefined : "_blank"} rel={l.url.startsWith("mailto") ? undefined : "noopener noreferrer"} className={`text-xl ${l.glow} hover:scale-125 transition-transform`}>
                  <i className={l.icon} />
                </a>
              ))}
            </div>
            <div className="flex justify-center md:justify-end gap-2">
              {langs.map((l) => (
                <button key={l.code} onClick={() => setLang(l.code)} className={`px-3 py-1 rounded text-xs font-semibold transition-all ${lang === l.code ? "bg-egos-cyan/20 text-egos-cyan border border-egos-cyan/30" : "text-white/40 hover:text-white border border-white/10"}`}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-egos-cyan/30 to-transparent" />
    </footer>
  );
}
