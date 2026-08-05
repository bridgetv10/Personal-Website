import Image from "next/image";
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
            <h2 className="sec-title">About Me</h2>
          </div>

          <div className="about-grid">
            <div className="portrait">
              <Image
                src="/MePic.jpeg"
                alt="Bridget Valdez outdoors"
                fill
                className="portrait-img"
                sizes="(max-width: 820px) 300px, 300px"
              />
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
                and various brain-teaser toys on her desk. When I took my first CS
                class, I recognized the feeling immediately &mdash; the same
                itch, the same satisfaction when a stuck thing finally turns.
                Programming is just puzzles where you also get to build the
                solution. I've also always been the creative type. I loved 
                playing music, drawing, telling stories and I think that 
                coding allows me to still be creative while also being logical and analytical. 
                I get to build things that are both functional and elegant, and I love
                the challenge of finding that balance.
              </p>
              <p>
                I&apos;m not committed to frontend or backend, and I like it
                that way. My projects have wandered from machine learning
                recommenders to Arduino hardware to data pipelines, and the
                constant is that I love the algorithms underneath &mdash; the
                part where you figure out <em>how</em> a thing should work
                before you make it work. I also love learning. So staying dynamic 
                in my coding interests allows me to continuing exploring.
              </p>
              <p>
                When I'm not at a keyboard, I'm trying my best to be outside — rock 
                climbing, hiking, throwing a ball with friends, or just sitting at 
                the park. I like the change of pace it gives me, and I'm always up 
                for trying something new. Music is the same way for me — I try to 
                listen to as much as I can and I'm always exploring, whether it's a 
                new artist or a new trail. I also do my best to keep up with whatever 
                sport season is happening, because there's always something worth watching.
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
