"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import * as gtag from "@/lib/gtag";

const LIVE_HOSTS = new Set(["koalastudios.ca", "www.koalastudios.ca"]);

const noSubscribe = () => () => {};

const GoogleAnalytics = () => {
  // Only the live domain reports, so Netlify previews and local builds stay out of the property.
  const live = useSyncExternalStore(
    noSubscribe,
    () => LIVE_HOSTS.has(window.location.hostname),
    () => false,
  );
  if (process.env.NEXT_PUBLIC_LOCAL_PREVIEW === "true" || !live) return null;
  return (
    <>
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID}`}
      />
      <Script
        id="gtag-init"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
                      window.dataLayer = window.dataLayer || [];
                      function gtag(){dataLayer.push(arguments);}
                      gtag('js', new Date());
                      gtag('config', '${gtag.GA_TRACKING_ID}', {
                      page_path: window.location.pathname,
                      });
                    `,
        }}
      />
    </>
  );
};

export default GoogleAnalytics;
