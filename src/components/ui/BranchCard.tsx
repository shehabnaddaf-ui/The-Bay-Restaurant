import type { Branch } from "@/types";
import type { Dictionary } from "@/types";
import type { Locale } from "@/types";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Button } from "./Button";

interface BranchCardProps {
  branch: Branch;
  locale: Locale;
  dict: Dictionary["branches"];
}

export function BranchCard({ branch, locale, dict }: BranchCardProps) {
  const name = locale === "ar" ? branch.nameAr : branch.nameEn;

  return (
    <article className="group border border-ivory/10 bg-espresso/60 p-8 transition-colors duration-500 hover:border-gold/30">
      <h3 className="font-display text-2xl font-light text-ivory">{name}</h3>
      <p className="mt-2 text-sm text-ivory-muted">{branch.phone}</p>

      <div className="mt-8 flex flex-col gap-3">
        <a href={`tel:${branch.phone}`} aria-label={`${dict.callBranch} — ${name}`}>
          <Button variant="secondary" className="w-full">
            <Phone className="h-4 w-4" aria-hidden />
            {dict.callBranch}
          </Button>
        </a>
        <a
          href={`https://wa.me/${branch.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${dict.whatsappBranch} — ${name}`}
        >
          <Button variant="secondary" className="w-full">
            <MessageCircle className="h-4 w-4" aria-hidden />
            {dict.whatsappBranch}
          </Button>
        </a>
        <a
          href={branch.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${dict.openMaps} — ${name}`}
        >
          <Button variant="primary" className="w-full">
            <MapPin className="h-4 w-4" aria-hidden />
            {dict.openMaps}
          </Button>
        </a>
      </div>
    </article>
  );
}
