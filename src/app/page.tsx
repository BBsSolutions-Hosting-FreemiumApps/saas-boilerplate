import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { Pricing } from "@/components/landing/pricing";
import { appUrl } from "@/config/site";
export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <section id="faq" className="shell section faq">
        <div className="section-heading">
          <p className="eyebrow">Before you get started</p>
          <h2>A few useful answers.</h2>
          <p>Clear expectations from the first click.</p>
        </div>
        <div>
          <details>
            <summary>Can I use the automations today?</summary>
            <p>
              {appUrl
                ? "Use Sign in to open the connected application. Check available integrations and plan details before purchasing."
                : "This website is a product preview. Registration and payments are not open on this page yet. The examples use illustrative data."}
            </p>
          </details>
          <details>
            <summary>Is the 14-day pass a monthly subscription?</summary>
            <p>
              No. The €14 pass is listed as a one-time purchase. The other plans
              are billed quarterly. Access and cancellation terms need to be
              available before checkout opens.
            </p>
          </details>
          <details>
            <summary>Will email replies be sent automatically?</summary>
            <p>
              The Email Replier workflow is designed around drafts that you
              review before sending. The examples on this website do not connect
              to your inbox or send email.
            </p>
          </details>
          <details>
            <summary>Which integrations and usage limits are included?</summary>
            <p>
              Gmail is the intended email integration. Supported forms,
              calendars, usage limits and setup support still need to be
              confirmed before launch.
            </p>
          </details>
          <details>
            <summary>How is my information handled?</summary>
            <p>
              This preview does not ask for inbox access or payment details.
              Before connecting an account, review the application’s privacy
              notice, requested permissions and service terms.
            </p>
          </details>
        </div>
      </section>
      <section id="availability" className="shell availability">
        <p className="eyebrow">
          {appUrl ? "Your next step" : "Product preview"}
        </p>
        <h2>
          {appUrl
            ? "Ready to explore the application?"
            : "A better workday is taking shape."}
        </h2>
        <p>
          {appUrl
            ? "Open the application to check availability and account options."
            : "Sign-up and payments are not available yet. For now, explore the examples and compare plans — no account or payment required."}
        </p>
        <a className="button" href={appUrl || "#examples"}>
          {appUrl ? "Open application" : "Explore the examples"} →
        </a>
      </section>
    </>
  );
}
