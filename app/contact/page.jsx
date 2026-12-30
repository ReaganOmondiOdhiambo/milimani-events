import Image from "next/image";
import { Clock3, Mail, PhoneCall, MapPin } from "lucide-react";
import NavBar from "@/components/revamp/NavBar";
import Reveal from "@/components/revamp/Reveal";
import ContactInquiryForm from "@/components/revamp/ContactInquiryForm";
import { getImageCollection } from "@/lib/media";
import { services } from "@/lib/services";
import { getCloudinarySiteImages } from "@/lib/site-images";

function firstMatch(items, keyword, fallback) {
  return items.find((item) => item.includes(keyword)) ?? fallback;
}

export default async function ContactPage() {
  const localImages = await getImageCollection();
  const cloudinaryImages = await getCloudinarySiteImages();
  const logo = firstMatch(localImages, "logo", localImages[0]);
  const venueImage =
    cloudinaryImages?.services?.["milimani-events"]?.hero?.[0] ??
    cloudinaryImages?.services?.["milimani-events"]?.all?.[0] ??
    localImages[0];

  const contactHighlights = [
    {
      icon: MapPin,
      label: "Branches",
      value: "Nairobi, Kisumu, Busia, Eldoret, Homabay & Kericho",
    },
    {
      icon: PhoneCall,
      label: "Call Us",
      value: "+254 712 345 001",
      href: "tel:+254712345001",
    },
    {
      icon: Mail,
      label: "Email Us",
      value: "quotes@milimanievents.co.ke",
      href: "mailto:quotes@milimanievents.co.ke",
    },
    {
      icon: Clock3,
      label: "Business Hours",
      value: "Mon-Sun: 7:00 a.m. - 7:00 p.m",
    },
  ];

  return (
    <main className="overflow-x-hidden bg-white">
      <NavBar logo={logo} services={services} solidOnLoad />

      <section className="px-3 pb-12 pt-32 sm:px-4 lg:px-5 lg:pb-16">
        <div className="mx-auto max-w-[84rem]">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Contact Milimani</p>
              <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.04] text-ink sm:text-5xl">
                Let&apos;s talk about what you need.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate sm:text-lg sm:leading-8">
                Reach out to our team for service details, availability, or a quote. We&apos;ll help you find the right next step.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {contactHighlights.map((item, index) => {
              const Icon = item.icon;
              const content = (
                <div className="border-t border-black/10 pt-4">
                  <Icon className="h-5 w-5 text-accent" />
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate">{item.label}</p>
                  <p className="mt-2 text-[15px] leading-6 text-ink">{item.value}</p>
                </div>
              );

              return (
                <Reveal key={item.label} delay={index * 0.04}>
                  {item.href ? (
                    <a href={item.href} className="block transition-colors hover:text-accent">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 px-3 py-12 sm:px-4 lg:px-5 lg:py-16">
        <div className="mx-auto grid max-w-[84rem] gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <div>
              <ContactInquiryForm />
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="relative min-h-[24rem] overflow-hidden bg-[#f0f0ed] sm:min-h-[30rem] lg:min-h-[36rem]">
              <Image
                src={venueImage}
                alt="Milimani Events contact"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
