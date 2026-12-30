import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PremiumMediaCard({
  image,
  title,
  description,
  href = "#contact",
  tag = "Featured",
  cta = "View Details",
  className = "",
}) {
  return (
    <Link
      href={href}
      className={`group block ${className}`}
    >
      <div className="relative aspect-[1.25/1] overflow-hidden bg-[#f0f0ed]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.025]"
        />
      </div>
      <div className="border-b border-black/10 pb-5 pt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">{tag}</p>
        <p className="mt-2 text-xl font-semibold leading-tight text-ink">{title}</p>
        <p className="mt-2 text-sm leading-6 text-slate">{description}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
          {cta}
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
