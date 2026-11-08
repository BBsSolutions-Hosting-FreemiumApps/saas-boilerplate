export function Hero() {
  return (
    <section className="shell hero">
      <div>
        <p className="eyebrow">
          <span className="dot" /> A little less busywork
        </p>
        <h1>
          Your back office.
          <br />
          <em>Room to breathe.</em>
        </h1>
        <p className="intro">
          Reply to customers. Follow up on leads. See how your day went. Three
          automations designed to take repetitive work off your plate.
        </p>
        <div className="actions">
          <a className="button" href="#examples">
            See how it works ↗
          </a>
          <a className="text-link" href="#pricing">
            Explore pricing →
          </a>
        </div>
        <p className="fine">
          Three focused workflows. One simpler working day.
        </p>
      </div>
      <div className="day-card" aria-label="Illustrative daily overview">
        <div className="card-top">
          <span>YOUR WORKDAY, SIMPLIFIED</span>
          <span className="pill">Example</span>
        </div>
        <h2>
          Small tasks.
          <br />
          Taken care of.
        </h2>
        <div className="timeline">
          {[
            [
              "01",
              "A reply, ready to review",
              "Email draft · You stay in control",
              "Draft",
            ],
            [
              "02",
              "A lead, followed up",
              "Next step · A meeting invitation",
              "Next up",
            ],
            [
              "03",
              "Your day, in one place",
              "Daily report · The useful details",
              "17:00",
            ],
          ].map(([n, title, copy, status]) => (
            <div key={n}>
              <span className="step-icon">{n}</span>
              <div>
                <strong>{title}</strong>
                <p>{copy}</p>
              </div>
              <span className="status">{status}</span>
            </div>
          ))}
        </div>
        <div className="card-bottom">
          <span className="dot" /> More time for the work that matters.
        </div>
      </div>
    </section>
  );
}
