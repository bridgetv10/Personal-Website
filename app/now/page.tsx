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
              <b>NOW</b>
              {" // the living room \u2500\u2500\u2510"}
            </span>
            <h2 className="sec-title">Currently</h2>
            <p className="sec-intro">
              A snapshot of right now &mdash; in the spirit of the old personal
              web, where a homepage was a place you kept, not just a resume you
              posted. Everything here rotates whenever the mood does.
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
