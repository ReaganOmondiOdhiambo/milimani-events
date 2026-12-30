import { ArrowRight, PhoneCall } from "lucide-react";
import QuoteTrigger from "@/components/revamp/QuoteTrigger";

export default function QuotePanel({ title, description }) {
  return (
    <div className="border-y border-black/10 py-8 text-ink sm:py-10">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent">Request a Quote</p>
      <h3 className="mt-3 text-[1.9rem] font-semibold leading-tight">{title}</h3>
      <p className="mt-3 max-w-2xl text-[15px] leading-7 text-slate sm:text-base sm:leading-8">{description}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <QuoteTrigger
          className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accentDeep"
        >
          Request Quote
          <ArrowRight className="h-4 w-4" />
        </QuoteTrigger>
        <a
          href="tel:+254712345001"
          className="inline-flex items-center justify-center gap-2 border border-black/15 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-black/40"
        >
          <PhoneCall className="h-4 w-4" />
          +254 712 345 001
        </a>
      </div>
    </div>
  );
}
