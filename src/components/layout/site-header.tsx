import { appUrl, siteConfig } from "@/config/site";
export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Main navigation">
        <a className="brand" href="#top">
          <span className="brand-mark">B</span>
          {siteConfig.name}
        </a>
        <div className="nav-links">
          <a href="#features">Automations</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">Questions</a>
        </div>
        <a
          className="button small"
          href={appUrl ? appUrl + "/api/auth/signin" : "#examples"}
        >
          {appUrl ? "Sign in" : "Explore the demo"} ↗
        </a>
      </nav>
    </header>
  );
}
