import { siteConfig } from "@/config/site";
export function SiteFooter() {
  return (
    <footer className="shell footer">
      <div>
        <a className="brand" href="#top">
          {siteConfig.name}
        </a>
        <p>Thoughtful automation for everyday work.</p>
        <small>
          © {new Date().getFullYear()} {siteConfig.name}
        </small>
      </div>
      <nav aria-label="Footer navigation">
        <a href="#features">Automations</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">Questions & availability</a>
      </nav>
    </footer>
  );
}
