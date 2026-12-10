import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import { Reveal } from "@/components/animation/Reveal";
import { HeroReel } from "@/components/home/HeroReel";
import { ResultsRow } from "@/components/results/ResultsRow";
import { BrandsBuiltFor } from "@/components/brands/BrandsBuiltFor";
import { Cta } from "@/components/site/Cta";
import { Arch, Folio, SectionHead } from "@/components/system";
import { Doodle } from "@/components/system/Doodle";
import { DrawOnView } from "@/components/system/DrawOnView";
import { Icon, serviceIcon } from "@/components/system/Icons";
import { LineArt } from "@/components/system/LineArt";
import { WorkGrid } from "@/components/work/WorkGrid";
import { servicesContent } from "@/content/pages/services";
import { getPublishedCaseStudies, isMarketingCase } from "@/lib/content";
import { auditOffer } from "@/lib/content/audit";
import { homeResults } from "@/lib/content/results";
import { createPageMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

const homeHeroLine = "Shopify stores, Meta ads and email for food, supplement and wellness brands. Toronto.";

export const metadata: Metadata = createPageMetadata({
  title: "Shopify Design, Meta Ads & Email Marketing Agency",
  description:
    "Toronto ecommerce studio for food, supplement and wellness brands: Shopify stores, Meta ads, Klaviyo email, packaging and 3D renders. Start with a free audit.",
  path: "/",
});

export default function Home() {
  // Marketing cases have the results band above; Selected work stays with stores, packaging and design.
  const caseStudies = getPublishedCaseStudies().filter((caseStudy) => !isMarketingCase(caseStudy)).slice(0, 6);

  return (
    <div className="ks-page">
      <section aria-labelledby="home-title">
        <div className="ks-masthead-space" aria-hidden="true" />
        <Folio className={styles.folio} items={["Shopify · Packaging · Growth", "Toronto"]} />

        <h1 className={`ks-x ks-split ${styles.heroTitle}`} id="home-title">
          <span>Brands</span> <em>that sell.</em>
        </h1>
        <div className={styles.heroLead}>
          <p className={styles.heroLine}>{homeHeroLine}</p>
          <div className={styles.heroActions}>
            <Cta href={auditOffer.href} data-analytics-cta="home-first-screen-audit">
              {auditOffer.shortCta}
            </Cta>
            <Cta href="/contact" variant="text" data-analytics-cta="home-first-screen">
              Start a project
            </Cta>
          </div>
        </div>
        <HeroReel
          className={styles.hero}
          label="Koala Studios reel: Shopify storefronts, product video and 3D work for Mercato di Bellina, Freezo, Wellth Foods, Whiskey Road and more"
        />
      </section>

      <section className={styles.results} aria-labelledby="home-results-title">
        <SectionHead
          id="home-results-title"
          title={
            <>
              Marketing that <em>pays</em>
            </>
          }
          aside={
            <Link className="ks-tlink" href="/work#marketing">
              See the ads and emails <span aria-hidden="true">↗</span>
            </Link>
          }
        />
        <ResultsRow items={homeResults} />
      </section>

      <section className={styles.intro} aria-label="The studio">
        <span className="ks-label">The studio</span>
        <div>
          <p className="ks-lede">
            We design and build <em>Shopify stores,</em> packaging, 3D renders and campaigns for consumer brands that want to{" "}
            <span className="ks-doodle-wrap">
              <em>sell more.</em>
              <Doodle className="ks-doodle-under" name="underline" />
            </span>
          </p>
          <div className={styles.actions}>
            <Cta href="/contact" data-analytics-cta="home-hero">
              Start a project
            </Cta>
            <Cta href="/work" variant="text">
              See the work
            </Cta>
          </div>
        </div>
      </section>

      <section className="ks-section" aria-labelledby="home-work-title">
        <SectionHead
          id="home-work-title"
          title={
            <>
              Selected <em>work</em>
            </>
          }
          aside={
            <span className={styles.workAside}>
              <Doodle name="arrow" />
              <Link className="ks-tlink" href="/work">
                All work <span aria-hidden="true">↗</span>
              </Link>
            </span>
          }
        />
        <WorkGrid caseStudies={caseStudies} variant="rail" />
      </section>

      <section className="ks-section" aria-labelledby="home-services-title">
        <SectionHead
          id="home-services-title"
          title={
            <>
              What we <em>do</em>
              <Doodle className="ks-doodle-spark" name="spark" />
            </>
          }
        />
        <div className={styles.services}>
          <Reveal className={styles.servicesArch}>
            <Arch src="/images/project/ara/ara_plants.jpg" alt="ÄRA protein coffee packaging among trailing plants" sizes="(max-width: 900px) 100vw, 36vw" />
            <Folio className={styles.archFolio} items={["ÄRA × Magnum", <em key="k" className="ks-it">Packaging</em>]} />
          </Reveal>
          <DrawOnView className="ks-index">
            {servicesContent.offerings.map((offering, index) => (
              <Link className={`ks-index__row ${styles.serviceRow}`} href={offering.href} key={offering.href} style={{ "--i": index } as CSSProperties}>
                <span className="ks-label">{offering.number}</span>
                <span>
                  <span className={styles.serviceTitle}>
                    <Icon name={serviceIcon(offering.href)} />
                    <span className="ks-x ks-index__name">{offering.title}</span>
                  </span>
                  <span className={styles.serviceCopy}>{offering.copy}</span>
                </span>
                <span className="ks-index__meta">{offering.kicker}</span>
              </Link>
            ))}
          </DrawOnView>
        </div>
      </section>

      <BrandsBuiltFor />

      <section className={`ks-section ${styles.audit}`} aria-labelledby="home-audit-title">
        <div className={styles.auditPanel}>
          <LineArt className={styles.auditArt} name="arches" />
          <span className="ks-label">{auditOffer.title}</span>
          <h2 className="ks-x ks-h2" id="home-audit-title">
            Not sure where <em>to start?</em>
          </h2>
          <p className="ks-body">{auditOffer.summary}</p>
          <Cta href={auditOffer.href} data-analytics-cta="home-audit">
            {auditOffer.cta}
          </Cta>
        </div>
      </section>
    </div>
  );
}
