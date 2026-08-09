import { Quote } from "lucide-react";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TESTIMONIALS_ARE_REAL, testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="grain bg-muted section">
      <div className="relative z-2 container-page">
        <SectionHeading
          align="center"
          eyebrow="In their words"
          title="What our customers say"
          description="Feedback from people who buy from the farm and from those who have walked the rows with us."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal
              as="li"
              key={testimonial.id}
              delay={index * 100}
              className="flex flex-col rounded-organic border bg-surface p-8"
            >
              <Quote className="size-8 text-accent/30" aria-hidden />
              <blockquote className="mt-5 flex-1">
                <p className="text-[1.0625rem] leading-relaxed text-pretty">
                  {testimonial.review}
                </p>
              </blockquote>
              <footer className="mt-7 border-t pt-5">
                <p className="font-medium">{testimonial.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {testimonial.role} · {testimonial.location}
                </p>
              </footer>
            </Reveal>
          ))}
        </ul>

        {!TESTIMONIALS_ARE_REAL ? (
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">
              Sample content:
            </strong>{" "}
            the quotes above are placeholders showing where genuine customer
            feedback will sit. Replace them in{" "}
            <code className="font-mono">src/data/testimonials.ts</code> with
            real, permitted reviews — or remove the section — before launch.
          </p>
        ) : null}
      </div>
    </section>
  );
}
