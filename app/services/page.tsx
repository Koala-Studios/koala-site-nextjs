import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/animation/Reveal";
import { Cta } from "@/components/site/Cta";
import { ArchWindow } from "@/components/system/ArchWindow";
import { Arch, Folio, IndexList, SectionHead } from "@/components/system";
import { serviceIcon } from "@/components/system/Icons";
import { LineArt } from "@/components/system/LineArt";
import { servicesContent } from "@/content/pages/services";
import { siteSettings } from "@/lib/content";
import { auditOffer } from "@/lib/content/audit";
import { createPageMetadata } from "@/lib/metadata";
import { toAbsoluteUrl } from "@/lib/routes";

import styles from "./services.module.css";

export const metadata: Metadata = createPageMetadata({
  title: servicesContent.seo.title,
  description: servicesContent.seo.description,
  path: servicesContent.seo.canonicalPath ?? "/services",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Shopify design, packaging, Meta ad management, and email marketing",
  description: servicesContent.seo.description,
  url: toAbsoluteUrl("/services"),
  provider: { "@type": "Organization", name: siteSettings.name, url: toAbsoluteUrl("/") },
  areaServed: [
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "United States" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Food, supplement and wellness brands" },
  serviceType: servicesContent.offerings.map((offering) => offering.title),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Koala Studios services",
    itemListElement: [
      ...servicesContent.offerings.map((offering) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: offering.title, description: offering.copy },
      })),
      ...servicesContent.plans.items.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        description: plan.copy,
        price: plan.price.replace(/[$,]/g, ""),
        priceCurrency: "CAD",
      })),
    ],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: servicesContent.faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

type Offering = (typeof servicesContent.offerings)[number] & {
  linkLabel?: string;
  portrait?: { src: string; alt: string };
};

const offerings: Offering[] = [...servicesContent.offerings, ...servicesContent.moreOfferings];

export default function ServicesPage() {
  return (
    <div className="ks-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([servicesJsonLd, faqJsonLd]) }} />

      <section className={styles.hero} aria-labelledby="services-title">
        <Folio items={["Services", "Build · Product · Traffic · Retention", "Toronto, Canada"]} />
        <h1 className={`ks-x ${styles.title}`} id="services-title">
          Design. Build. <em>Grow.</em>
        </h1>
        <div className={styles.heroFoot}>
          <div className={styles.heroCopy}>
            <p className="ks-lede">{servicesContent.hero.summary}</p>
            <div className={styles.heroActions}>
              <Cta href={auditOffer.href} data-analytics-cta="services-first-screen-audit">
                {auditOffer.shortCta}
              </Cta>
              <Cta href="/contact" variant="text" data-analytics-cta="services-first-screen">
                Start a project
              </Cta>
            </div>
          </div>
          <dl className={styles.proof}>
            {servicesContent.proof.map((item) => (
              <div key={item.label}>
                <dt className="ks-label ks-muted">{item.label}</dt>
                <dd className="ks-x">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ArchWindow
        className={styles.band}
        src="/images/project/ara/ara_hero.webp"
        alt="Ära protein coffee sachet, mug and box rendered in warm morning light"
        sizes="100vw"
        archX={50}
        priority
      >
        <p className={`ks-label ${styles.bandCaption}`}>Ära · 3D renders</p>
      </ArchWindow>

      {offerings.map((offering) => (
        <section className="ks-section" aria-labelledby={`service-${offering.number}`} key={offering.href}>
          <SectionHead
            index={offering.number}
            id={`service-${offering.number}`}
            title={offering.title}
            aside={<span className={`ks-it ${styles.kicker}`}>{offering.kicker}</span>}
          />
          <div className={styles.offering}>
            <Reveal className={styles.offeringCopy}>
              {offering.portrait ? (
                <Arch className={styles.portrait} src={offering.portrait.src} alt={offering.portrait.alt} sizes="13rem" />
              ) : (
                <LineArt className={styles.art} name={serviceIcon(offering.href)} />
              )}
              <p className="ks-lede">{offering.copy}</p>
              <p className={`ks-it ${styles.note}`}>{offering.note}</p>
              <Link className="ks-tlink" href={offering.href}>
                {offering.linkLabel ?? "Full service details"} <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
            <IndexList items={offering.deliverables.map((item, index) => ({ key: item, lead: String(index + 1).padStart(2, "0"), name: item }))} />
          </div>
        </section>
      ))}

      <section className="ks-section" aria-labelledby="services-process-title">
        <SectionHead index="07" id="services-process-title" title={<>How we <em>work</em></>} />
        <ol className={styles.steps}>
          {servicesContent.delivery.map((step) => (
            <li className={styles.step} key={step.number}>
              <span className="ks-num">{step.number}</span>
              <h3 className="ks-x ks-h3">{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ks-section" aria-labelledby="services-engagement-title">
        <SectionHead index="08" id="services-engagement-title" title={<>Two ways <em>in</em></>} />
        <div className={styles.engagements}>
          {[servicesContent.engagement.project, servicesContent.engagement.retainer].map((mode) => (
            <div className={styles.engagement} key={mode.title}>
              <h3 className="ks-x ks-h3">{mode.title}</h3>
              <p>{mode.copy}</p>
              <IndexList items={mode.points.map((point) => ({ key: point, name: point, lead: "·" }))} />
            </div>
          ))}
        </div>
      </section>

      <section className="ks-section" aria-labelledby="services-plans-title">
        <SectionHead index="09" id="services-plans-title" title={<>Plans and <em>prices</em></>} />
        <ul className={styles.plans}>
          {servicesContent.plans.items.map((plan) => (
            <li className={styles.plan} key={plan.name}>
              <h3 className="ks-x ks-h3">{plan.name}</h3>
              <p className={styles.price}>
                {"was" in plan && plan.was ? (
                  <>
                    <s className={styles.was}>
                      <span className="koala-sr-only">Normally </span>
                      {plan.was}
                    </s>{" "}
                  </>
                ) : null}
                <span className="ks-x">{plan.price}</span> <span className={styles.unit}>{plan.unit}</span>
              </p>
              <p className={styles.planCopy}>{plan.copy}</p>
            </li>
          ))}
        </ul>
        <p className={styles.planNote}>{servicesContent.plans.note}</p>
      </section>

      <section className="ks-section" aria-labelledby="services-faq-title">
        <SectionHead index="10" id="services-faq-title" title={<>Common <em>questions</em></>} />
        <dl className={styles.faq}>
          {servicesContent.faq.map((item) => (
            <div className={styles.faqItem} key={item.question}>
              <dt className="ks-x ks-h3">{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="ks-section" aria-labelledby="services-audit-title">
        <div className={styles.audit}>
          <LineArt className={styles.auditArt} name="arches" />
          <span className="ks-label">{auditOffer.title}</span>
          <h2 className="ks-x ks-h2" id="services-audit-title">
            Not sure where <em>to start?</em>
          </h2>
          <p>{auditOffer.summary}</p>
          <Cta href={auditOffer.href} data-analytics-cta="services-audit">
            {auditOffer.cta}
          </Cta>
        </div>
      </section>
    </div>
  );
}
