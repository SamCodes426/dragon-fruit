import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { farmImages } from "@/data/images";

const harvestNotes = [
  {
    title: "Picked by colour, not by calendar",
    detail:
      "Dragon fruit does not ripen once it is cut. We read the skin colour and the lift of the bracts, and take only what is ready that day.",
  },
  {
    title: "Cut in the cool of the morning",
    detail:
      "Fruit harvested before the heat holds its condition far better on the journey. Field heat is the enemy of shelf life.",
  },
  {
    title: "Graded, wiped and packed the same day",
    detail:
      "Every fruit is handled individually, sorted by size, and packed into ventilated cartons. Anything marked or over-ripe stays with us.",
  },
];

export function HarvestSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <FarmImage
        src={farmImages.harvestWide}
        alt="A crate of freshly harvested dragon fruit at the edge of the plantation"
        rounded={false}
        className="absolute inset-0 h-full w-full"
        imageClassName="opacity-35"
        sizes="100vw"
      />
      <div aria-hidden className="absolute inset-0 -z-1 bg-forest-deep" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/70 to-transparent"
      />

      <div className="relative z-2 container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-sage uppercase">
            <span aria-hidden className="h-px w-6 bg-sage/50" />
            The harvest
          </span>
          <h2 className="mt-5 max-w-lg text-display-sm text-balance text-cream sm:text-display">
            Harvested at the right moment
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-cream/75">
            Almost everything about how a dragon fruit tastes is decided in the
            last week on the plant, and in the hour it is cut. Get that wrong
            and no amount of careful packing will fix it.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <ul className="flex flex-col">
            {harvestNotes.map((note, index) => (
              <li
                key={note.title}
                className="border-t border-cream/12 py-7 first:border-t-0 first:pt-0 last:pb-0"
              >
                <div className="flex gap-5">
                  <span className="font-mono text-xs font-semibold text-blush/70">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl text-cream">{note.title}</h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-cream/65">
                      {note.detail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
