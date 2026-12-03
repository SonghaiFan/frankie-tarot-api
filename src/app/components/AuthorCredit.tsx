import React from "react";
import { useTranslation } from "react-i18next";
import FrankSignature from "./FrankSignature";

const AUTHOR_URL = "https://github.com/SonghaiFan";

/** The page's sign-off: the handwritten mark and the author's name, one link. */
const AuthorCredit = ({ openLink }: { openLink?: (url: string) => Promise<void> }) => {
  const { t } = useTranslation();
  return (
    <a
      href={AUTHOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      // Embedded hosts sandbox plain links, so ask the host to open it when it can.
      onClick={openLink && ((event) => {
        event.preventDefault();
        void openLink(AUTHOR_URL).catch(() => window.open(AUTHOR_URL, "_blank", "noopener"));
      })}
      className="group relative z-10 flex flex-col items-end gap-2 whitespace-nowrap text-[10px] font-light leading-[2] tracking-[0.3em] text-white/55 transition-colors hover:text-white focus-visible:text-white"
    >
      {/* On phones the logo comes down from the header to sign the page; wider
          screens already carry it top left, so only the name sits here. */}
      <span aria-hidden="true" className="md:hidden">
        <FrankSignature className="h-7 w-auto text-white/80" />
      </span>
      <span className="-mr-[0.3em] underline-offset-4 group-hover:underline group-focus-visible:underline">{t("intro.credit")}</span>
    </a>
  );
};

export default AuthorCredit;
