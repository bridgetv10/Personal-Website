import Reveal from "@/components/Reveal";
import { currently } from "@/lib/data";

export default function NowPage() {
  const ticker = currently.items
    .map((i) => `${i.label}: ${i.title}`)
    .join("  \u2739  ");

  return (
    <>
      <div className="marquee" aria-hidden="true">
        <span className="track">
          {ticker} {"\u2739"} {ticker}
        </span>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-label">
              {"\u250C\u2500\u2500 "}
              <b>What's Up?</b>
              {" // the living room \u2500\u2500\u2510"}
            </span>
            <h2 className="sec-title">What's up with me right now?</h2>
            <p className="sec-intro">
              A little snapshot of what is going on in my life right now. In the spirit 
              of the old web where websites were highly customized and personal, 
              this page is a place to share what I'm currently into, working on, 
              or thinking about. Updated when I feel like it, so check back every 
              once in a while to see what's new.
            </p>
          </div>

          <span className="updated-stamp">updated {currently.updated}</span>

          <div className="grid cols-3">
            {currently.items.map((it, i) => (
              <Reveal key={it.label} delay={i * 0.05}>
                <div className="card">
                  <span className="now-label">
                    {it.icon} {it.label}
                  </span>
                  <h3>{it.title}</h3>
                  <p className="desc">{it.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
