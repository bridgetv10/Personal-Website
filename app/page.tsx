import Link from "next/link";
import Typewriter from "@/components/Typewriter";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import ProjectCard from "@/components/ProjectCard";
import { identity, projects, stats } from "@/lib/data";
import Yucca from "@/components/Yucca";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="hero">
        <Yucca />
        <div className="wrap">
          <p className="prompt-line">
            <span className="ps1">bridget@bvos</span>:~$ whoami{" "}
            <span className="cursor" aria-hidden="true" />
          </p>
          <h1>
            Hi, I&apos;m <span className="glow">Bridget</span> &mdash;{" "}
            <Typewriter words={identity.roles} />
          </h1>
          <p className="lede">
            Software engineer from Santa Fe, New Mexico &mdash; recent CS grad
            from Occidental College. The same part of my brain that loves
            Rubik&apos;s cubes and brain teasers is the part that loves writing
            code: turn it over, find the pattern, don&apos;t put it down until
            it clicks.
          </p>
          <div className="hero-actions">
            <Link href="/projects" className="btn">
              ls projects/
            </Link>
            <Link href="/about" className="btn ghost">
              cat about.txt
            </Link>
          </div>
          <p className="loc-line">
            <span aria-hidden="true">▲</span> santa fe, new mexico ·
            35.69°N 105.94°W · 7,199 ft
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <span className="sec-label">
                {"\u250C\u2500\u2500 "}
                <b>STATS</b>
                {" // pulled from real projects \u2500\u2500\u2510"}
              </span>
              <h2 className="sec-title">Numbers with stories behind them</h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="stats">
              {stats.map((s) => (
                <StatCounter key={s.label} {...s} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <span className="sec-label">
                {"\u250C\u2500\u2500 "}
                <b>WORK</b>
                {" // selected \u2500\u2500\u2510"}
              </span>
              <h2 className="sec-title">Featured projects</h2>
              <p className="sec-intro">
                From PyTorch models to Arduino wiring to a bot with music
                opinions. <Link href="/projects">All five are here &rarr;</Link>
              </p>
            </div>
          </Reveal>
          <div className="grid cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.07}>
                <ProjectCard p={p} />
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
                <b>STATUS</b>
                {" // right now \u2500\u2500\u2510"}
              </span>
              <h2 className="sec-title">Where I&apos;m at</h2>
              <p className="sec-intro">
                Currently an IT&ndash;Geospatial Intern at the New Mexico Office
                of the State Engineer, helping wrangle the data behind the
                state&apos;s water &mdash; and looking for a full-time software
                engineering role where I can keep learning fast. If that sounds
                like your team,{" "}
                <a href={`mailto:${identity.email}`}>say hi</a>. (Keyboard
                person? Press <kbd>&#8984;K</kbd>.)
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
