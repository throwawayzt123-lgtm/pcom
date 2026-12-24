/* Layout reference: 21st.dev "Giant Wordmark Footer" (@kedhareswer, 35508) */
import { Icon } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { FOOTER, navId, SERVICES, SITE } from "@/config/site";
import { FooterWordmark } from "./footer-wordmark";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center gap-2 py-1 leading-snug text-ink-muted transition-colors duration-200 hover:text-primary-text";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-sm font-bold">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}

export function Footer() {
  const c = SITE.contact;
  return (
    <footer className="border-t border-line bg-surface pt-16 md:pt-24">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_0.8fr_1.2fr]">
          <div className="max-w-sm">
            <LogoMark className="mb-5 h-14 w-auto text-ink" />
            <p className="text-ink-muted">{FOOTER.blurb}</p>
          </div>
          <Column title="Services">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <a className={linkClass} href="#services">
                  {s.title}
                </a>
              </li>
            ))}
          </Column>
          <Column title="Company">
            {SITE.nav.map((label) => (
              <li key={label}>
                <a className={linkClass} href={`#${navId(label)}`}>
                  {label}
                </a>
              </li>
            ))}
          </Column>
          <Column title="Contact">
            <li>
              <a className={linkClass} href={c.phoneHref}>
                <Icon name="ri-phone-line" /> {c.phone}
              </a>
            </li>
            <li>
              <a className={linkClass} href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                <Icon name="ri-whatsapp-line" /> WhatsApp
              </a>
            </li>
            <li>
              <a className={linkClass} href={c.emailHref}>
                <Icon name="ri-mail-line" /> {c.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2 text-ink-muted">
              <Icon name="ri-map-pin-line" /> {c.location}
            </li>
          </Column>
        </div>
        <div className="mt-16 mb-10">
          <FooterWordmark />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-ink-muted">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {FOOTER.rights}
          </p>
          <a href="#home" className={linkClass}>
            <Icon name="ri-arrow-up-line" /> {FOOTER.top}
          </a>
        </div>
      </Container>
    </footer>
  );
}
