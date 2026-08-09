import { harvestSeason } from "@/data/availability";
import { FARM_NAME } from "@/data/farm";

export type Faq = { question: string; answer: string };

/**
 * Shown in the FAQ accordion and emitted as FAQPage structured data.
 * Keep answers factual — anything speculative should be softened or removed
 * before launch, because search engines will surface these verbatim.
 */
export const faqs: Faq[] = [
  {
    question: "What varieties of dragon fruit do you grow?",
    answer:
      "Red-fleshed and white-fleshed dragon fruit are our main crop, and we grow yellow dragon fruit in smaller quantity. Red is sweeter and fuller in flavour; white is milder and more refreshing; yellow is the sweetest but arrives later in the season.",
  },
  {
    question: "When is dragon fruit available?",
    answer: `Our harvest window runs roughly from ${harvestSeason.window}, with the heaviest picking in ${harvestSeason.peak}. Plants flower in cycles, so fruit comes in waves rather than continuously. Check the availability section on the home page for what is being picked right now.`,
  },
  {
    question: "Do you sell directly from the farm?",
    answer:
      "Yes — direct sale is how we prefer to work. You can place an order through the form on this site, message us on WhatsApp, or buy in person from the farm during store hours.",
  },
  {
    question: "Do you deliver?",
    answer:
      "PLACEHOLDER — describe your delivery areas, courier partners, minimum order and charges here. Until this is filled in, please confirm delivery with us when you place your order request.",
  },
  {
    question: "Can I visit the farm?",
    answer:
      "You are welcome to. Visits are best in the early morning or late afternoon, and we ask you to book in advance so someone is free to walk you through the plantation. Use the farm visit form to request a date.",
  },
  {
    question: "Can I buy dragon fruit in bulk?",
    answer:
      "Yes. Bulk orders are picked and packed to your schedule rather than from stock, so please give us as much notice as you can — particularly for large volumes during peak weeks.",
  },
  {
    question: "Do you accept corporate or wholesale orders?",
    answer:
      "We supply restaurants, hotels, cafés, juice bars, retailers and distributors, and we handle corporate gifting during the season. Send your requirement through the bulk enquiry form and we will come back with availability and rates.",
  },
  {
    question: "How should dragon fruit be stored?",
    answer:
      "Keep whole fruit at room temperature if you plan to eat it within a couple of days, or refrigerate it to hold it longer. Once cut, cover it and refrigerate, and eat it soon after — the flesh loses its texture quickly in the open air.",
  },
  {
    question: "How long does fresh dragon fruit stay good?",
    answer:
      "Handled well and kept cool, whole fruit typically stays in good condition for several days after harvest. Because we pick against orders rather than storing stock, the fruit you receive has usually been on the plant within the last day or two.",
  },
  {
    question: "Can I buy plants or saplings?",
    answer: `PLACEHOLDER — confirm whether ${FARM_NAME} sells cuttings or saplings, in what quantity and season, and at what price. If you do not sell planting material, replace this answer to say so.`,
  },
];
