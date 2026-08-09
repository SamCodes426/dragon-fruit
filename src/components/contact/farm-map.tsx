import { ExternalLink, MapPin, Navigation } from "lucide-react";

import { CtaAnchor } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { farmAddress, farmContact } from "@/data/farm";
import { farmImages } from "@/data/images";

/**
 * Farm location panel.
 *
 * If `farmContact.mapsEmbedUrl` is set in `src/data/farm.ts`, a Google Maps
 * iframe is rendered; otherwise a styled fallback stands in. Embeds need no API
 * key — if you later move to a keyed provider such as Mapbox or the Maps
 * JavaScript API, proxy the request through a route handler so the key stays on
 * the server.
 *
 * Note: an embedded map is a third-party frame. Add the provider's origin to
 * `frame-src` in the CSP in `next.config.ts` before it will load.
 */
export function FarmMap() {
  return (
    <div className="overflow-hidden rounded-organic border">
      {farmContact.mapsEmbedUrl ? (
        <iframe
          src={farmContact.mapsEmbedUrl}
          title="Map showing the location of the farm"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-16/10 w-full border-0"
        />
      ) : (
        <div className="relative">
          <FarmImage
            src={farmImages.farmRows}
            alt=""
            aria-hidden
            rounded={false}
            className="aspect-16/10 w-full"
            imageClassName="opacity-35"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
          <div aria-hidden className="absolute inset-0 bg-forest-deep/70" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-cream/12 text-cream backdrop-blur-sm">
              <MapPin className="size-6" aria-hidden />
            </span>
            <p className="mt-5 max-w-sm text-lg text-cream">{farmAddress}</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-cream/60">
              Map embed not configured yet — add{" "}
              <code className="font-mono">mapsEmbedUrl</code> in{" "}
              <code className="font-mono">src/data/farm.ts</code>.
            </p>
            <CtaAnchor
              href={farmContact.mapsUrl}
              target="_blank"
              variant="inverse"
              size="sm"
              className="mt-6"
            >
              <Navigation aria-hidden />
              Open in Maps
              <ExternalLink aria-hidden className="size-3.5" />
            </CtaAnchor>
          </div>
        </div>
      )}
    </div>
  );
}
