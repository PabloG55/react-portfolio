import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./marketing.module.css";

type LanguageLink = { label: string; href: string; lang: string; short?: string };

export function ProductHeader({ name, icon, links, action, navLabel = `${name} navigation`, language }: { name: string; icon: string; links: { label: string; href: string }[]; action?: { label: string; href: string }; navLabel?: string; language?: LanguageLink }) {
  return <header className={styles.header}><div className={styles.headerInner}>
    <a className={styles.wordmark} href="#top"><Image src={icon} alt="" width={36} height={36} /><span>{name}</span></a>
    <nav aria-label={navLabel}>{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}{language && <a href={language.href} hrefLang={language.lang} lang={language.lang} aria-label={language.label} title={language.label}>{language.short ?? language.label}</a>}</nav>
    {action && <a className={styles.navAction} href={action.href}>{action.label}<ArrowUpRight size={14} /></a>}
  </div></header>;
}

const footerLabels = {
  en: { privacy: "Privacy", terms: "Terms", support: "Support", deleteAccount: "Delete account", madeBy: "Made by Pablo Garces" },
  es: { privacy: "Privacidad", terms: "Términos", support: "Soporte", deleteAccount: "Eliminar cuenta", madeBy: "Hecho por Pablo Garces" },
};

// The legal and support pages are in English only; the Spanish footer names them in Spanish.
export function ProductFooter({ name, app, children, lang = "en", language }: { name: string; app: string; children?: ReactNode; lang?: "en" | "es"; language?: LanguageLink }) {
  const l = footerLabels[lang];
  const site = `https://${app}.pablogarces.dev`;
  return <footer className={styles.footer}><div className={styles.footerInner}><a className={styles.footerBrand} href="#top">{name}</a><div>{children ?? <><a href={`${site}/privacy`}>{l.privacy}</a>{app === "trainpilot" && <a href={`${site}/terms`}>{l.terms}</a>}<a href={`${site}/support`}>{l.support}</a>{app === "trainpilot" && <a href={`${site}/delete-account`}>{l.deleteAccount}</a>}</>}{language && <a href={language.href} hrefLang={language.lang} lang={language.lang}>{language.label}</a>}<a href="https://pablogarces.dev">{l.madeBy} <ArrowUpRight size={12} /></a></div><span>© 2026 PGLabs</span></div></footer>;
}
