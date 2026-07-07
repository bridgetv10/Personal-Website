import Reveal from "@/components/Reveal";
import { identity, interests } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-label">
              {"\u250C\u2500\u2500 "}
              <b>ABOUT</b>
              {" // field notes \u2500\u2500\u2510"}
            </span>
            <h2 className="sec-title">cat about.txt</h2>
          </div>

          <div className="about-grid">
            <div className="portrait">
              [your photo here]
              <br />
              <br />
              ideally somewhere outside &mdash; a trail, a crag, a summit
            </div>

            <div className="about-body">
              <p>
                I grew up in Santa Fe, New Mexico &mdash; high desert, big
                skies, mountains in every direction &mdash; and I never really
                stopped orienting myself by them. I studied computer science at
                Occidental College in Los Angeles, and now I&apos;m back home
                working as an IT&ndash;Geospatial Intern at the New Mexico
                Office of the State Engineer, where I help manage the data
                behind the state&apos;s water resources.
              </p>
              <p>
                The honest origin story of me and code: puzzles. I&apos;ve
                always been the person with a Rubik&apos;s cube in her backpack
                and a brain-teaser toy on her desk. When I took my first CS
                class, I recognized the feeling immediately &mdash; the same
                itch, the same satisfaction when a stuck thing finally turns.
                Programming is just puzzles where you also get to build the
                solution.
              </p>
              <p>
                I&apos;m not committed to frontend or backend, and I like it
                that way. My projects have wandered from machine learning
                recommenders to Arduino hardware to data pipelines, and the
                constant is that I love the algorithms underneath &mdash; the
                part where you figure out <em>how</em> a thing should work
                before you make it work. I ask &quot;wait, but why does that
                work?&quot; more than is probably polite.
              </p>
              <p className="dim">
                [OPTIONAL: a sentence or two more &mdash; a class that changed
                how you think, a favorite spot in NM, anything that feels like
                you.]
              </p>
              <p>
                When I&apos;m not at a keyboard, I&apos;m outside. Climbing,
                hiking, trail running &mdash; anything that gets me up high
                with a view. And there is almost always music playing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <span className="sec-label">
                {"\u250C\u2500\u2500 "}
                <b>INTERESTS</b>
                {" // off the clock \u2500\u2500\u2510"}
              </span>
              <h2 className="sec-title">Things I love</h2>
            </div>
          </Reveal>
          <div className="grid cols-3">
            {interests.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.05}>
                <div className="card">
                  <div className="meta">
                    <span style={{ fontSize: "1.2rem", color: "var(--accent)" }}>
                      {it.icon}
                    </span>
                  </div>
                  <h3>{it.title}</h3>
                  <p className="desc">{it.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <span className="sec-label">
                {"\u250C\u2500\u2500 "}
                <b>CONTACT</b>
                {" // say hi \u2500\u2500\u2510"}
              </span>
              <h2 className="sec-title">Let&apos;s talk</h2>
              <p className="sec-intro">
                I&apos;m looking for a full-time software engineering role
                &mdash; somewhere I can learn fast, dig into hard problems, and
                work with people who like explaining things. Reach me at{" "}
                <a href={`mailto:${identity.email}`}>{identity.email}</a>, or
                find me on <a href={identity.github}>GitHub</a> and{" "}
                <a href={identity.linkedin}>LinkedIn</a>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
