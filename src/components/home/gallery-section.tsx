import { Gallery } from "@/components/home/gallery";
import { SectionHeading } from "@/components/common/section-heading";

export function GallerySection() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="From the farm"
          title="A season, in pictures"
          description="The rows at dawn, flowers that open for a single night, crates coming in off the field. Select any image to see it larger."
        />
        <div className="mt-14">
          <Gallery />
        </div>
      </div>
    </section>
  );
}
