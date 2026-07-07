"use client";

import { useEffect, useState } from "react";
import { identity } from "@/lib/data";
import Ridge from "./Ridge";

export default function Footer() {
  // A loving homage to the classic hit counter. It counts up while you
  // watch, which is exactly as real as the originals ever were.
  const [count, setCount] = useState(4821);

  useEffect(() => {
    const id = setInterval(
      () => setCount((c) => c + (Math.random() < 0.4 ? 1 : 0)),
      2800
    );
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="site-footer">
      <Ridge />
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-links">
            <a href={identity.github}>github</a>
            <a href={identity.linkedin}>linkedin</a>
            <a href={`mailto:${identity.email}`}>email</a>
            <a href={identity.resumeUrl}>resume.pdf</a>
          </div>
          <div className="counter" title="okay, not a real counter. but it believes in itself.">
            <span>visitor no.</span>
            <span className="digits">{String(count).padStart(6, "0")}</span>
          </div>
        </div>

        <div className="badge-row" aria-hidden="true">
          <span className="badge-8831 b1">made in santa&nbsp;fe</span>
          <span className="badge-8831 b2">powered by curiosity</span>
          <span className="badge-8831 b3">best viewed outdoors</span>
        </div>

        <div className="footer-fine">
          <span>&copy; {new Date().getFullYear()} bridget valdez</span>
          <span>35.69°N 105.94°W · 7,199 ft</span>
          <span>built with next.js + framer motion</span>
          <span>try the konami code</span>
        </div>
      </div>
    </footer>
  );
}
