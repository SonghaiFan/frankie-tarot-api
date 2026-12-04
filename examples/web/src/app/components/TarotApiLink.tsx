import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DEFAULT_TAROT_API_URL } from "@/api/defaults";

export function TarotApiLink({ className, openLink }: {
  className?: string;
  openLink?: (url: string) => Promise<void>;
}) {
  const { t } = useTranslation();

  return (
    <a
      href={DEFAULT_TAROT_API_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={openLink && ((event) => {
        event.preventDefault();
        void openLink(DEFAULT_TAROT_API_URL).catch(() =>
          window.open(DEFAULT_TAROT_API_URL, "_blank", "noopener"),
        );
      })}
      className={`pointer-events-auto inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap px-1 text-xs text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:text-white focus-visible:underline ${className ?? ""}`}
    >
      {t("header.apiDocs")}
      <ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.5} />
    </a>
  );
}
