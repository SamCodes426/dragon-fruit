import { Reveal } from "@/components/common/reveal";
import { trustItems } from "@/data/content";

export function TrustBar() {
  return (
    <section aria-label="Why buy from us" className="border-b bg-surface">
      <ul className="container-page grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14">
        {trustItems.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 80}>
            <item.icon className="size-6 text-leaf" aria-hidden />
            <h2 className="mt-4 font-sans text-[0.9375rem] font-semibold tracking-tight">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.detail}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
