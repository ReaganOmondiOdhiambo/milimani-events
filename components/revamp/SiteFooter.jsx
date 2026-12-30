import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Facebook, Instagram, Linkedin, Music2 } from "lucide-react";
import QuoteTrigger from "@/components/revamp/QuoteTrigger";
import { getImageCollection } from "@/lib/media";
import { branches, contactEmail, phoneContacts, socialLinks } from "@/lib/site";

function firstMatch(items, keyword, fallback) {
  return items.find((item) => item.includes(keyword)) ?? fallback;
}

const iconMap = {
  Instagram,
  Facebook,
  TikTok: Music2,
  LinkedIn: Linkedin,
};

export default async function SiteFooter() {
  const allImages = await getImageCollection();
  const logo = firstMatch(allImages, "logo", allImages[0]);

  return (
    <footer className="w-full bg-[#171717] text-white">
      <div className="mx-auto max-w-[84rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.2fr_0.7fr_1fr] md:gap-12">
          <div>
            <Image
              src={logo}
              alt="Milimani Events logo"
              width={220}
              height={86}
              className="h-auto w-[8.5rem] object-contain sm:w-[9.5rem]"
            />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/65">
              Events, farm, lifestyle, and transport services for our community.
            </p>
            <QuoteTrigger className="mt-6 inline-flex items-center justify-center bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accentDeep">
              Request a Quote
            </QuoteTrigger>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Explore</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/80">
              <Link href="/" className="transition hover:text-white">Home</Link>
              <Link href="/#about" className="transition hover:text-white">About us</Link>
              <Link href="/services" className="transition hover:text-white">Services</Link>
              <Link href="/gallery" className="transition hover:text-white">Gallery</Link>
              <Link href="/contact" className="transition hover:text-white">Contact us</Link>
            </div>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Get in touch</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/80">
              {phoneContacts.map((contact) => (
                <a key={contact.number} href={contact.href} className="transition hover:text-white">
                  {contact.number}
                </a>
              ))}
              <a href={`mailto:${contactEmail}`} className="transition hover:text-white">{contactEmail}</a>
            </div>
            <p className="mt-5 text-xs leading-5 text-white/55">
              Branches: {branches.join(", ")}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/55">
            {"\u00A9"} 2026 Milimani Events & Lifestyle Hub. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-4 text-white/60">
              {socialLinks.map((item) => {
                const Icon = iconMap[item.label];
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="transition hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <a href="#top" className="inline-flex items-center gap-1.5 text-xs text-white/65 transition hover:text-white">
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
