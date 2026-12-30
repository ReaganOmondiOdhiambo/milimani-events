"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import QuoteTrigger from "@/components/revamp/QuoteTrigger";
import { slugifyCategory } from "@/lib/services";

export default function ServiceCategoryExplorer({
  categories,
  images,
  fallbackImage,
  serviceName,
  serviceSlug,
  activeCategorySlug,
}) {
  const resolvedIndex = Math.max(
    0,
    categories.findIndex((category) => slugifyCategory(category.name) === activeCategorySlug),
  );
  const [activeIndex, setActiveIndex] = useState(resolvedIndex);

  useEffect(() => {
    setActiveIndex(resolvedIndex);
  }, [resolvedIndex]);

  const activeCategory = categories[activeIndex];
  const activeImage = useMemo(
    () => images[activeIndex] ?? fallbackImage,
    [activeIndex, fallbackImage, images],
  );

  return (
    <div className="mt-12">
      <div className="overflow-x-auto">
        <div className="flex min-w-max gap-6 border-b border-black/10">
          {categories.map((category, index) => {
            const isActive = index === activeIndex;
            const categorySlug = slugifyCategory(category.name);

            return (
              <Link
                key={category.name}
                href={`/services/${serviceSlug}?category=${categorySlug}#categories`}
                className={`border-b-2 px-1 py-4 text-left text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-accent text-accent"
                    : "border-transparent text-slate hover:text-ink"
                }`}
              >
                {category.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div id="categories" className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center"
          >
            <div className="flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Category</p>
                <h3 className="mt-4 max-w-lg text-[1.9rem] font-semibold leading-tight text-ink sm:text-[2.2rem]">
                  {activeCategory.name}
                </h3>
                <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate sm:text-base sm:leading-8">
                  {activeCategory.description}
                </p>
              </div>

              <div className="mt-8 space-y-5">
                <div className="inline-flex items-start gap-3 text-sm leading-6 text-slate">
                  <Check className="h-4 w-4 text-accent" />
                  <span>{activeCategory.meta}</span>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <QuoteTrigger
                    className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accentDeep"
                    service={serviceName}
                    category={activeCategory.name}
                    notes={`Interested category: ${activeCategory.name}`}
                  >
                    Request Quote
                    <ArrowRight className="h-4 w-4" />
                  </QuoteTrigger>
                  <a
                    href="tel:+254712345001"
                    className="inline-flex items-center justify-center border border-black/15 px-5 py-3 text-sm font-semibold text-ink transition hover:border-black/40"
                  >
                    Call Us
                  </a>
                </div>
              </div>
            </div>

            <div className="relative min-h-[22rem] bg-[#f0f0ed] sm:min-h-[28rem]">
              <Image
                src={activeImage}
                alt={`${serviceName} - ${activeCategory.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
