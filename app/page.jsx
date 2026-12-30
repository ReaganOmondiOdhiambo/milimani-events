import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import NavBar from "@/components/revamp/NavBar";
import HeroVideoSlider from "@/components/revamp/HeroVideoSlider";
import Reveal from "@/components/revamp/Reveal";
import SectionIntro from "@/components/revamp/SectionIntro";
import GalleryGrid from "@/components/revamp/GalleryGrid";
import PremiumMediaCard from "@/components/revamp/PremiumMediaCard";
import QuoteTrigger from "@/components/revamp/QuoteTrigger";
import { getImageCollection, pickEvery } from "@/lib/media";
import { services } from "@/lib/services";
import { getCloudinarySiteImages } from "@/lib/site-images";
import {
  BriefcaseBusiness,
  CalendarClock,
  MapPin,
} from "lucide-react";

function firstMatch(items, keyword, fallback) {
  return items.find((item) => item.includes(keyword)) ?? fallback;
}


export default async function HomePage() {
  const localImages = await getImageCollection();
  const cloudinaryImages = await getCloudinarySiteImages();
  const heroSlides = [
    {
      src: "https://res.cloudinary.com/dwxm1x2ig/video/upload/v1776328597/milimani-site/download.mp4",
      label: "Milimani Events",
      description: "Tents chairs sound and setup support for polished occasions",
    },
    {
      src: "https://res.cloudinary.com/dwxm1x2ig/video/upload/v1776328814/milimani-site/Untitled-design-%281%29.mp4",
      label: "Milimani Farm",
      description: "Broilers eggs cockrails and local chicken supply made simple",
    },
    {
      src: "https://res.cloudinary.com/dwxm1x2ig/video/upload/v1776329225/milimani-site/Untitled-design-%282%29.mp4",
      label: "Milimani Carwash",
      description: "Carwash lifestyle services with bar kitchen and water refill convenience",
    },
    {
      src: "https://res.cloudinary.com/dwxm1x2ig/video/upload/v1776329484/milimani-site/Untitled-design-%283%29.mp4",
      label: "Milimani Hearse",
      description: "Practical transport options for group movement and utility support",
    },
    {
      src: "https://res.cloudinary.com/dwxm1x2ig/video/upload/v1776329531/milimani-site/Untitled-design-%284%29.mp4",
      label: "Milimani Events",
      description: "Event support that brings tents seating sound and setup into one clear request",
    },
    {
      src: "https://res.cloudinary.com/dwxm1x2ig/video/upload/v1776329820/milimani-site/Untitled-design-%285%29.mp4",
      label: "Milimani Lifestyle",
      description: "Everyday services food carwash and convenience brought closer to the community",
    },
    {
      src: "https://res.cloudinary.com/dwxm1x2ig/video/upload/v1776330034/milimani-site/Untitled-design-%286%29.mp4",
      label: "Milimani Transport",
      description: "Reliable vehicle and hearse support for family event and group movement needs",
    },
  ];
  const logo = firstMatch(localImages, "logo", localImages[0]);
  const eventsImages = cloudinaryImages?.services?.["milimani-events"]?.all ?? localImages;
  const eventSoundImages = cloudinaryImages?.services?.["milimani-events"]?.categories?.sounds ?? eventsImages;
  const farmImages = cloudinaryImages?.services?.["milimani-farm"]?.all ?? localImages;
  const broilerImages = cloudinaryImages?.services?.["milimani-farm"]?.categories?.broilers ?? farmImages;
  const eggImages = cloudinaryImages?.services?.["milimani-farm"]?.categories?.eggs ?? farmImages;
  const localChickenImages = cloudinaryImages?.services?.["milimani-farm"]?.categories?.["local-chicken"] ?? farmImages;
  const carwashImages = cloudinaryImages?.services?.["milimani-carwash"]?.all ?? localImages;
  const barImages = cloudinaryImages?.services?.["milimani-carwash"]?.categories?.bar ?? carwashImages;
  const kitchenImages = cloudinaryImages?.services?.["milimani-carwash"]?.categories?.["milimani-kitchen"] ?? carwashImages;
  const hearseImages = cloudinaryImages?.services?.["milimani-hearse"]?.all ?? localImages;
  const busImages = cloudinaryImages?.services?.["milimani-hearse"]?.categories?.["33-seater-bus"] ?? hearseImages;
  const rootImages = cloudinaryImages?.uncategorized ?? localImages;

  const aboutImages = [eventsImages[0], carwashImages[0]].filter(Boolean);
  const serviceCards = [
    {
      title: "Milimani Events",
      description: "Tents chairs sound and event setup support presented as one clear service hub",
      image: eventsImages[2] ?? localImages[0],
      href: "/services/milimani-events",
      tag: "Top Pick",
    },
    {
      title: "Milimani Farm",
      description: "Broilers eggs cockrails and local chicken supply made easy to browse and quote",
      image: farmImages[0] ?? localImages[1],
      href: "/services/milimani-farm",
      tag: "Popular",
    },
    {
      title: "Milimani Carwash",
      description: "Bar kitchen and water refill services grouped into one practical lifestyle stop",
      image: carwashImages[0] ?? rootImages[1] ?? localImages[2],
      href: "/services/milimani-carwash",
      tag: "Featured",
    },
    {
      title: "Milimani Hearse",
      description: "33 seater bus Nissan 6 seater and Prado trailer options for transport needs",
      image: hearseImages[0] ?? localImages[3],
      href: "/services/milimani-hearse",
      tag: "Most Requested",
    },
  ];
  const tentingCards = [
    {
      title: "Sounds",
      description: "Sound hire and playback support for celebrations launches and public facing setups",
      image: eventSoundImages[0] ?? eventsImages[0] ?? localImages[0],
      href: "/services/milimani-events",
      tag: "Milimani Events",
    },
    {
      title: "Broilers",
      description: "Farm supply for homes kitchens and repeat buyers looking for reliable poultry stock",
      image: broilerImages[1] ?? broilerImages[0] ?? farmImages[0] ?? localImages[1],
      href: "/services/milimani-farm?category=broilers#categories",
      tag: "Milimani Farm",
    },
    {
      title: "Milimani Kitchen",
      description: "Food and refreshment service for people stopping by the carwash and lifestyle hub",
      image: kitchenImages[0] ?? carwashImages[0] ?? rootImages[1] ?? localImages[2],
      href: "/services/milimani-carwash?category=milimani-kitchen#categories",
      tag: "Milimani Carwash",
    },
    {
      title: "33 Seater Bus",
      description: "Group transport support for movement that needs a clearer capacity option",
      image: busImages[0] ?? hearseImages[0] ?? localImages[3],
      href: "/services/milimani-hearse?category=33-seater-bus#categories",
      tag: "Milimani Hearse",
    },
    {
      title: "Eggs",
      description: "Everyday and bulk egg supply for homes institutions shops and repeat orders",
      image: eggImages[0] ?? broilerImages[2] ?? localChickenImages[0] ?? farmImages[0] ?? localImages[4],
      href: "/services/milimani-farm?category=eggs#categories",
      tag: "Milimani Farm",
    },
    {
      title: "Bar",
      description: "A chill stop with drinks and a relaxed social environment while on site",
      image: barImages[0] ?? carwashImages[0] ?? rootImages[1] ?? localImages[5],
      href: "/services/milimani-carwash?category=bar#categories",
      tag: "Milimani Carwash",
    },
  ];

  const galleryImages = pickEvery(
    [
      ...eventsImages,
      ...farmImages,
      ...carwashImages,
      ...hearseImages,
      ...rootImages,
    ],
    2,
    9,
  );
  const whyChooseUsSteps = [
    {
      step: "Step 1",
      title: "Understand the request",
      description:
        "We begin with the actual need the service required and the practical details that shape a useful quote",
    },
    {
      step: "Step 2",
      title: "Match the right category",
      description:
        "From tents to broilers to transport we guide clients to the right category without unnecessary back and forth",
    },
    {
      step: "Step 3",
      title: "Deliver with follow through",
      description:
        "Once the request is clear we stay responsive through setup supply or transport so the process feels steady",
    },
  ];
  const whyChooseUsProjects = [
    {
      title: "Milimani Events",
      description:
        "Tents seating sound and practical setup support presented in one clear service flow for polished occasions",
      image: eventsImages[1] ?? eventsImages[0] ?? localImages[0],
      href: "/services/milimani-events",
      location: "Homabay",
      focus: "Tents sound chairs",
      timing: "Fast quote support",
    },
    {
      title: "Milimani Farm",
      description:
        "Broilers local chicken and farm supply options organized so clients can identify the right category quickly",
      image: farmImages[1] ?? farmImages[0] ?? localImages[1],
      href: "/services/milimani-farm",
      location: "Homabay",
      focus: "Broilers eggs local chicken",
      timing: "Everyday supply enquiries",
    },
  ];

  return (
    <main className="overflow-x-hidden">
      <NavBar logo={logo} services={services} />

      <section id="home" className="relative min-h-screen overflow-hidden bg-ink text-white">
        <HeroVideoSlider slides={heroSlides} />
        <div className="relative mx-auto flex min-h-screen max-w-[84rem] items-end px-3 pb-16 pt-32 sm:px-4 lg:px-5">
          <div className="max-w-3xl">

            <Reveal delay={0.06}>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[0.94] sm:text-5xl lg:text-6xl">
                Everything you need from <span className="text-accent">events to everyday essentials</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-[15px] leading-7 text-white/74 sm:text-base sm:leading-8">
                Discover event hire farm produce lifestyle services and transport options in one
                clear place with faster enquiries and a smoother quote experience
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <QuoteTrigger
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-accentDeep"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </QuoteTrigger>
                <a
                  href="tel:+254712345001"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white/30 hover:bg-white/15"
                >
                  <PhoneCall className="h-4 w-4" />
                  Call Us
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="about" className="px-3 py-12 sm:px-4 lg:px-5 lg:py-16">
        <div className="mx-auto max-w-[84rem]">
          <div className="grid gap-5 md:grid-cols-[1fr_0.85fr] md:items-end">
            <Reveal>
              <h2 className="max-w-xl text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Who We Are and Why We Care
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="max-w-md text-base leading-7 text-slate md:justify-self-end sm:text-lg sm:leading-8">
                Since 2016 we have grown from one hearse into a trusted local team serving our community through events farming lifestyle and transport
              </p>
            </Reveal>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-7 md:gap-4">
            <Reveal className="relative aspect-square overflow-hidden rounded-[1.1rem] bg-[#f0f0ed] md:row-span-2 md:aspect-auto">
              <Image
                src={aboutImages[0]}
                alt="Milimani team supporting local events"
                fill
                sizes="(max-width: 768px) 50vw, 50vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={0.08} className="relative aspect-square overflow-hidden rounded-[1.1rem] bg-[#f0f0ed] md:aspect-[1.7/1]">
              <Image
                src={aboutImages[1] ?? aboutImages[0]}
                alt="Milimani lifestyle services"
                fill
                sizes="(max-width: 768px) 50vw, 50vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={0.12} className="col-span-2 flex flex-col items-start justify-center py-2 md:col-span-1">
              <p className="max-w-xl text-base leading-7 text-slate sm:text-lg sm:leading-8">
                From <span className="font-semibold text-accent">planning</span> to delivery our team brings local services closer to home and gives every customer reliable support with care throughout the process
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink transition hover:border-accent hover:text-accent"
              >
                Explore our services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services" className="px-3 py-16 sm:px-4 lg:px-5 lg:py-[4.5rem]">
        <div className="mx-auto max-w-[84rem]">
          <Reveal>
            <SectionIntro
              eyebrow="What we do"
              title="Everyday services all in one place"
              description="Explore practical support for events farming carwash and transport delivered by one local team"
              centered
            />
          </Reveal>
          <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {serviceCards.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <PremiumMediaCard
                  image={service.image}
                  title={service.title}
                  description={service.description}
                  href={service.href}
                  tag={service.tag}
                  cta="View Details"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.08] bg-[#f8f8f6] px-3 py-16 sm:px-4 lg:px-5 lg:py-24">
        <div className="mx-auto max-w-[84rem]">
          <Reveal>
            <SectionIntro
              eyebrow="Service Highlights"
              title="A closer look at what we offer"
              description="Browse a few of the services our clients ask about most"
            />
          </Reveal>
          <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {tentingCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.04}>
                <PremiumMediaCard
                  image={card.image}
                  title={card.title}
                  description={card.description}
                  href={card.href}
                  tag={card.tag}
                  cta="Request Quote"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 py-16 sm:px-4 lg:px-5 lg:py-24">
        <div className="mx-auto max-w-[84rem]">
          <div className="flex flex-col gap-5 border-b border-black/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent">How we work</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Straightforward from start to finish
              </h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent">
              Learn more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-7 py-8 md:grid-cols-3">
            {whyChooseUsSteps.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="border-t border-black/10 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item.step}</p>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="border-t border-black/10 pt-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent">Why Milimani</p>
                <h3 className="mt-2 text-2xl font-semibold text-ink">Local service thoughtfully delivered</h3>
              </div>
              <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent">
                View all services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {whyChooseUsProjects.map((project) => (
                <article key={project.title} className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
                  <Link href={project.href} className="relative aspect-[1.25/1] overflow-hidden bg-[#f0f0ed]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover transition duration-500 hover:scale-[1.025]"
                    />
                  </Link>
                  <div>
                    <h4 className="text-lg font-semibold text-ink">{project.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate">
                      <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-accent" />{project.location}</span>
                      <span className="inline-flex items-center gap-1.5"><BriefcaseBusiness className="h-3.5 w-3.5 text-accent" />{project.focus}</span>
                      <span className="inline-flex items-center gap-1.5"><CalendarClock className="h-3.5 w-3.5 text-accent" />{project.timing}</span>
                    </div>
                    <Link href={project.href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent">
                      Explore service <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="px-3 py-16 sm:px-4 lg:px-5 lg:py-[4.5rem]">
        <div className="mx-auto max-w-[84rem]">
          <Reveal>
            <SectionIntro
              eyebrow="Gallery"
              title="See more of Milimani"
              description="Explore photos from Milimani Events Farm Carwash and Hearse services"
              centered
            />
          </Reveal>
          <div className="mt-10">
            <GalleryGrid images={galleryImages} />
          </div>
          <div className="mt-8 flex justify-center">
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-ink transition hover:border-black/20"
            >
              Open full gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 px-3 pb-10 pt-16 sm:px-4 lg:px-5 lg:pt-20">
        <div className="mx-auto max-w-[84rem]">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.78fr]">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-accent">Contact and Quotes</p>
              <h2 className="mt-3 text-[1.65rem] font-semibold leading-tight sm:text-[1.9rem]">
                Need a direct line to the team
              </h2>
              <p className="mt-3 max-w-2xl text-[13px] leading-6 text-slate sm:text-[14px] sm:leading-7">
                Visit the contact page for branch details business hours and an enquiry form or request a quick quote
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="border-t border-black/10 pt-4 text-ink">
                <a
                  href="tel:+254712345001"
                  className="mb-3 flex items-center gap-3 border-b border-black/10 pb-3 text-sm font-semibold"
                >
                  <PhoneCall className="h-5 w-5 text-accent" />
                  +254 712 345 001
                </a>
                <a
                  href="mailto:quotes@milimanievents.co.ke"
                  className="mb-5 block border-b border-black/10 pb-3 text-sm font-semibold"
                >
                  quotes@milimanievents.co.ke
                </a>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 border border-black/15 px-4 py-3 text-sm font-semibold text-ink transition hover:border-black/40"
                  >
                    Contact Page
                  </Link>
                  <QuoteTrigger
                    className="inline-flex items-center justify-center gap-2 bg-accent px-4 py-3 text-sm font-semibold text-white transition hover:bg-accentDeep"
                    service="General Quote Request"
                  >
                    Get a Quote
                    <ArrowRight className="h-4 w-4" />
                  </QuoteTrigger>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

    </main>
  );
}
