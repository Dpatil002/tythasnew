"use client";

import { useEffect, useRef } from "react";

/**
 * Renders a "Custom HTML" block from the blog editor as real HTML.
 * The HTML is in the server-rendered page (good for SEO); <script> tags inside it
 * are re-created after load so they actually run.
 */
export default function HtmlEmbed({ code }: { code: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll("script").forEach((old) => {
      const s = document.createElement("script");
      for (const { name, value } of Array.from(old.attributes)) s.setAttribute(name, value);
      s.text = old.text;
      old.replaceWith(s);
    });
  }, [code]);

  return <div ref={ref} className="html-embed my-2 max-w-full overflow-x-auto" dangerouslySetInnerHTML={{ __html: code }} />;
}
