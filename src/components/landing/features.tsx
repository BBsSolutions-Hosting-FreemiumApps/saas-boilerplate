const features = [
  {
    n: "01",
    label: "Email Replier",
    title: "An inbox with a head start.",
    copy: "Start with an AI-written draft instead of a blank reply. Review the wording before anything is sent.",
    example:
      "Thanks for your enquiry, Alex. I’d be happy to discuss the project. Would Tuesday afternoon work for a quick call?",
    caption: "Example reply · awaiting your review",
    flow: "Incoming email → Draft reply → Your review",
  },
  {
    n: "02",
    label: "Lead Follow-up",
    title: "Keep the conversation going.",
    copy: "Give new enquiries a clear next step, from the first response to a meeting invitation.",
    example:
      "New enquiry: website redesign. Next step: ask about the project timeline and offer an introductory call.",
    caption: "Example lead · suggested next step",
    flow: "New enquiry → Follow-up → Meeting invitation",
  },
  {
    n: "03",
    label: "Daily Operations Reporter",
    title: "Close the day with clarity.",
    copy: "Bring activity and outstanding tasks into one concise report, so you know what needs your attention.",
    example:
      "Today: 8 reply drafts prepared, 3 leads followed up. Needs attention: review 2 drafts and confirm tomorrow’s meeting.",
    caption: "Illustrative report · sample data",
    flow: "Daily activity → Summary → Your next actions",
  },
];
export function Features() {
  return (
    <section id="features" className="section shell">
      <div className="section-heading">
        <p className="eyebrow">Built around your day</p>
        <h2>
          Three workflows.
          <br />
          Fewer loose ends.
        </h2>
        <p>
          Explore what each automation is designed to do. Open an example to see
          the kind of output you can expect.
        </p>
      </div>
      <div id="examples" className="feature-grid">
        {features.map((f) => (
          <article className="feature-card" key={f.n}>
            <div className="feature-label">
              <span>{f.n}</span>
              {f.label}
            </div>
            <h3>{f.title}</h3>
            <p>{f.copy}</p>
            <details>
              <summary>
                View an example <span aria-hidden="true">+</span>
              </summary>
              <div className="example">
                <p>{f.example}</p>
                <small>{f.caption}</small>
              </div>
            </details>
            <p className="flow">{f.flow}</p>
          </article>
        ))}
      </div>
      <p className="fine">
        Examples illustrate the intended workflows; they are not live customer
        activity.
      </p>
    </section>
  );
}
