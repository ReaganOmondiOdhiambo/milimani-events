import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import NavBar from "@/components/revamp/NavBar";
import Reveal from "@/components/revamp/Reveal";
import QuotePanel from "@/components/revamp/QuotePanel";
import { getImageCollection, getVideoCollection } from "@/lib/media";
import { getServiceBySlug, services, slugifyCategory } from "@/lib/services";
import ServiceCategoryExplorer from "@/components/revamp/ServiceCategoryExplorer";
import QuoteTrigger from "@/components/revamp/QuoteTrigger";
import { getCloudinarySiteImages } from "@/lib/site-images";

function firstMatch(items, keyword, fallback) {
  return items.find((item) => item.includes(keyword)) ?? fallback;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServicePage({ params, searchParams }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const localImages = await getImageCollection();
  const cloudinaryImages = await getCloudinarySiteImages();
  const allVideos = await getVideoCollection();
  const logo = firstMatch(localImages, "logo", localImages[0]);
  const serviceImageSet = cloudinaryImages?.services?.[service.slug];
  const serviceImages = serviceImageSet?.all?.length ? serviceImageSet.all : localImages;
  const heroImage = serviceImageSet?.hero?.[0] ?? serviceImages[0] ?? localImages[0];
  const heroVideo = firstMatch(allVideos, "09.59", allVideos[0]);
  const activeCategorySlug = service.categories.some(
    (category) => slugifyCategory(category.name) === searchParams?.category,
  )
    ? searchParams.category
    : slugifyCategory(service.categories[0].name);
  const categoryImages = service.categories.map((category, index) => {
    const categorySlug = slugifyCategory(category.name);
    return serviceImageSet?.categories?.[categorySlug]?.[0] ?? serviceImages[index] ?? heroImage;
  });

  return (
    <main className="overflow-x-hidden bg-white">
      <NavBar logo={logo} services={services} transparentOnLoad />

      <section className="relative min-h-[38rem] overflow-hidden bg-ink text-white lg:min-h-[42rem]">
        <Image
          src={heroImage}
          alt={service.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {heroVideo ? (
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        ) : null}
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[38rem] max-w-[84rem] items-center justify-center px-5 pb-12 pt-28 text-center lg:min-h-[42rem]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Milimani services</p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[0.98] sm:text-5xl lg:text-6xl">
              {service.heroTitle}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-white/85 sm:text-base sm:leading-8">
              {service.heroDescription}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <QuoteTrigger
                className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accentDeep"
                service={service.name}
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </QuoteTrigger>
              <a
                href="#categories"
                className="inline-flex items-center justify-center border border-white/50 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore services
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-3 py-14 sm:px-4 lg:px-5 lg:py-20">
        <div className="mx-auto max-w-[84rem]">
          <div className="grid gap-10 border-b border-black/[0.08] pb-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">What We Do</p>
                <h2 className="mt-5 text-3xl font-semibold leading-[1.02] text-ink sm:text-4xl">
                  Find the right service for you.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="max-w-2xl text-base leading-8 text-ink">
                {service.blurb} If you already know what you need, you can jump straight into the right category below and request a quote without digging through too much information.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <ServiceCategoryExplorer
              categories={service.categories}
              images={categoryImages}
              fallbackImage={heroImage}
              serviceName={service.name}
              serviceSlug={service.slug}
              activeCategorySlug={activeCategorySlug}
            />
          </Reveal>
        </div>
      </section>

      <section id="quote" className="px-3 pb-12 pt-4 sm:px-4 lg:px-5">
        <div className="mx-auto max-w-[84rem]">
          <Reveal>
            <QuotePanel
              title={`Ready to book ${service.shortName.toLowerCase()} support?`}
              description="Share what you need, when you need it, and where you are based. We will respond with a tailored quotation."
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
