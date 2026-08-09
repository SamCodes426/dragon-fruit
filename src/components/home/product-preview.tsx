import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { ProductCard } from "@/components/order/product-card";
import { products } from "@/data/products";

export function ProductPreview() {
  return (
    <section id="products" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Fresh from the farm"
          title="Fresh dragon fruit, straight from the farm"
          description="We pick against confirmed orders rather than holding stock, so what reaches you was on the plant a day or two earlier. Choose a variety, tell us how much, and we'll confirm the harvest date."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal
              as="li"
              key={product.id}
              delay={index * 100}
              className="h-full"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
