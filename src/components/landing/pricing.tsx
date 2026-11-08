import { PLANS } from "@/lib/stripe/plans";
import { appUrl, checkoutUrl } from "@/config/site";
export function Pricing() {
  return (
    <section id="pricing" className="pricing-section">
      <div className="shell section">
        <div className="section-heading">
          <p className="eyebrow">Keep it simple</p>
          <h2>Choose what works for you.</h2>
          <p>
            One workflow or all three. Clear quarterly prices, with the monthly
            equivalent shown for easy comparison.
          </p>
        </div>
        <div className="price-grid">
          {(["starter", "pro", "business"] as const).map((id, i) => {
            const p = PLANS[id];
            return (
              <article
                className={
                  "price-card " + (id === "business" ? "featured" : "")
                }
                key={id}
              >
                <p className="eyebrow">
                  {p.name}
                  {id === "business" ? " · Full collection" : ""}
                </p>
                <h3>
                  €{p.priceEur}
                  <span> / quarter</span>
                </h3>
                <p>Equivalent to €{p.priceEur / 3} per month</p>
                <hr />
                <p>
                  {
                    [
                      "Choose the workflow you need most.",
                      "Bring two everyday workflows together.",
                      "Email, lead follow-up and daily reporting.",
                    ][i]
                  }
                </p>
                <a className="button" href={checkoutUrl(id)}>
                  {appUrl ? "Choose " + p.name : "Check availability"} →
                </a>
              </article>
            );
          })}
        </div>
        <div className="trial">
          <div>
            <p className="eyebrow">Prefer to explore first?</p>
            <h3>All three apps. 14 days. €{PLANS.trial.priceEur}.</h3>
            <p>A one-time pass, separate from the quarterly plans.</p>
          </div>
          <a className="button" href={checkoutUrl("trial")}>
            {appUrl ? "Start 14-day pass" : "View launch information"} →
          </a>
        </div>
        <p className="fine">
          All prices exclude VAT. Quarterly plans are billed every three months,
          not monthly.
        </p>
      </div>
    </section>
  );
}
