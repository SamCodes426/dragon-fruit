import { z } from "zod";

import { visitPurposes } from "@/data/content";
import { WEIGHT_OPTIONS, products } from "@/data/products";

/**
 * Validation for every enquiry form on the site.
 *
 * These schemas are deliberately framework-agnostic — the same objects can be
 * reused server-side to validate `POST` bodies once an API is added.
 */

const requiredName = z
  .string()
  .trim()
  .min(2, "Please tell us your name")
  .max(80, "That name is longer than we can store");

/**
 * Deliberately permissive: people write numbers in many shapes, and rejecting a
 * real customer's number is far more costly than accepting an odd one. Allows a
 * leading `+` or `(` (area codes), then digits, spaces, brackets and dashes.
 */
const phone = z
  .string()
  .trim()
  .min(7, "Please enter a contact number")
  .max(20, "That number looks too long")
  .regex(/^[+(\d][\d\s()-]{6,19}$/, "Please enter a valid contact number");

const requiredEmail = z.email("Please enter a valid email address");

const optionalEmail = z
  .union([z.literal(""), z.email("Please enter a valid email address")])
  .transform((value) => (value === "" ? undefined : value));

const optionalText = (max = 800) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters`)
    .optional();

const productIds = products.map((product) => product.id) as [
  string,
  ...string[],
];

export const orderSchema = z.object({
  name: requiredName,
  phone,
  email: optionalEmail,
  productId: z.enum(productIds, { error: "Please choose a variety" }),
  weight: z.enum(WEIGHT_OPTIONS, { error: "Please choose an order size" }),
  quantity: z.coerce
    .number({ error: "Please enter a quantity" })
    .int("Please enter a whole number")
    .min(1, "Quantity must be at least 1")
    .max(200, "For quantities this large, please use the bulk enquiry form"),
  deliveryDate: optionalText(40),
  address: z
    .string()
    .trim()
    .min(10, "Please enter a full delivery address")
    .max(400, "Please keep the address under 400 characters"),
  message: optionalText(),
});

export type OrderInput = z.infer<typeof orderSchema>;

export const visitSchema = z.object({
  name: requiredName,
  phone,
  email: optionalEmail,
  visitors: z.coerce
    .number({ error: "Please enter the number of visitors" })
    .int("Please enter a whole number")
    .min(1, "There must be at least one visitor")
    .max(60, "For groups this size, please call us to plan the visit"),
  date: z.string().trim().min(1, "Please choose a preferred date"),
  time: z.string().trim().min(1, "Please choose a preferred time"),
  purpose: z.enum(visitPurposes, { error: "Please choose a purpose" }),
  message: optionalText(),
});

export type VisitInput = z.infer<typeof visitSchema>;

export const bulkSchema = z.object({
  name: requiredName,
  business: z
    .string()
    .trim()
    .min(2, "Please enter your business name")
    .max(120, "Please keep the business name under 120 characters"),
  phone,
  email: requiredEmail,
  quantity: z
    .string()
    .trim()
    .min(1, "Roughly how much do you need?")
    .max(80, "Please keep this short"),
  requirement: z
    .string()
    .trim()
    .min(10, "Tell us a little about your requirement")
    .max(800, "Please keep this under 800 characters"),
  location: z
    .string()
    .trim()
    .min(2, "Where should we deliver?")
    .max(160, "Please keep the location under 160 characters"),
});

export type BulkInput = z.infer<typeof bulkSchema>;

export const contactSchema = z.object({
  name: requiredName,
  email: requiredEmail,
  phone: z
    .union([z.literal(""), phone])
    .transform((v) => (v === "" ? undefined : v)),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject")
    .max(120, "Please keep the subject under 120 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more")
    .max(1200, "Please keep your message under 1200 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;
