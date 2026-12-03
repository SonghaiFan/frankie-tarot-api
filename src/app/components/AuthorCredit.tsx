import React from "react";

const AUTHOR_URL = "https://github.com/SonghaiFan";

/** The one author credit, identical in every language and screen size. */
const AuthorCredit = ({ openLink, className = "" }: { openLink?: (url: string) => Promise<void>; className?: string }) => (
  <a
    href={AUTHOR_URL}
    target="_blank"
    rel="noopener noreferrer"
    // Embedded hosts sandbox plain links, so ask the host to open it when it can.
    onClick={openLink && ((event) => {
      event.preventDefault();
      void openLink(AUTHOR_URL).catch(() => window.open(AUTHOR_URL, "_blank", "noopener"));
    })}
    className={`whitespace-nowrap font-sans text-[11px] normal-case tracking-wide text-white/70 underline-offset-4 hover:text-white hover:underline focus-visible:text-white focus-visible:underline ${className}`}
  >
    songhai fan/范松海
  </a>
);

export default AuthorCredit;
