import { useState } from "react";
import { useI18n } from "./I18nContext.jsx";
import { motion } from "framer-motion";

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [toast, setToast] = useState(false);
  const [particles, setParticles] = useState([]);
  const list = t("services.list") || [];

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setToast(true);
    setTimeout(() => setToast(false), 4000);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const onBtnClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const np = Array.from({ length: 12 }).map((_, i) => ({ id: Date.now() + i, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }));
    setParticles((prev) => [...prev, ...np]);
    setTimeout(() => setParticles((prev) => prev.filter((p) => !np.find((n) => n.id === p.id))), 1000);
  };

  const social = [
    { name: "Instagram", handle: "@egoscode", url: "https://instagram.com/egoscode", icon: "fa-brands fa-instagram", glow: "social-icon-instagram" },
    { name: "Facebook", handle: "EGOS CODE", url: "https://www.facebook.com/profile.php?id=61592553782803", icon: "fa-brands fa-facebook", glow: "social-icon-facebook" },
    { name: "Telegram", handle: "@E_1_code", url: "https://t.me/E_1_code", icon: "fa-brands fa-telegram", glow: "social-icon-telegram" },
    { name: "Email", handle: "egocode48@gmail.com", url: "mailto:egocode48@gmail.com", icon: "fa-solid fa-envelope", glow: "social-icon-email" },
  ];

  return (
    <section id="contact" className="relative w-full min-h-screen py-24 circuit-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">{t("contact.title")}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-egos-cyan via-egos-blue to-egos-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <form onSubmit={onSubmit} className="glass-card p-8 space-y-6">
              <div><label className="block text-white/70 mb-2 text-sm">{t("contact.form.name")}</label><input type="text" name="name" value={form.name} onChange={onChange} required className="form-input" placeholder={t("contact.form.name")} /></div>
              <div><label className="block text-white/70 mb-2 text-sm">{t("contact.form.email")}</label><input type="email" name="email" value={form.email} onChange={onChange} required className="form-input" placeholder={t("contact.form.email")} /></div>
              <div><label className="block text-white/70 mb-2 text-sm">{t("contact.form.phone")}</label><input type="tel" name="phone" value={form.phone} onChange={onChange} className="form-input" placeholder={t("contact.form.phone")} /></div>
              <div><label className="block text-white/70 mb-2 text-sm">{t("contact.form.service")}</label>
                <select name="service" value={form.service} onChange={onChange} required className="form-input">
                  <option value="">{t("contact.form.selectService")}</option>
                  {list.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                </select>
              </div>
              <div><label className="block text-white/70 mb-2 text-sm">{t("contact.form.message")}</label><textarea name="message" value={form.message} onChange={onChange} required rows={4} className="form-input resize-none" placeholder={t("contact.form.message")} /></div>
              <button type="submit" onClick={onBtnClick} className="btn-neon btn-neon-filled w-full relative overflow-hidden">{t("contact.form.submit")}</button>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-6">{t("contact.socialTitle")}</h3>
              <div className="space-y-4">
                {social.map((l, i) => (
                  <a key={i} href={l.url} target={l.url.startsWith("mailto") ? undefined : "_blank"} rel={l.url.startsWith("mailto") ? undefined : "noopener noreferrer"} className="social-link group">
                    <div className={`text-2xl ${l.glow} group-hover:scale-110 transition-transform animate-float`} style={{ animationDelay: `${i * 0.2}s` }}><i className={l.icon} /></div>
                    <div><p className="font-semibold text-white">{l.name}</p><p className="text-white/50 text-sm">{l.handle}</p></div>
                    <i className="fa-solid fa-arrow-up-right-from-square text-white/30 ml-auto text-sm group-hover:text-egos-cyan transition-colors" />
                  </a>
                ))}
              </div>
            </div>
            <div className="glass-card p-6 mt-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-egos-cyan to-egos-purple flex items-center justify-center"><i className="fa-solid fa-bolt text-white text-xl" /></div>
                <div><p className="font-bold text-white">{t("contact.followUs")}</p><p className="text-white/50 text-sm">EGOS CODE</p></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {particles.map((p) => (
        <motion.div key={p.id} initial={{ x: p.x, y: p.y, scale: 0, opacity: 1 }}
          animate={{ x: p.x + (Math.random() - 0.5) * 200, y: p.y + (Math.random() - 0.5) * 200, scale: [0, 1.5, 0], opacity: [1, 1, 0] }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="fixed w-3 h-3 rounded-full pointer-events-none z-[9999]"
          style={{ background: "radial-gradient(circle, #00d4ff, #7b2fff)", boxShadow: "0 0 10px #00d4ff" }} />
      ))}

      <div className={`toast ${toast ? "show" : ""}`}>{t("contact.form.success")}</div>
    </section>
  );
}
