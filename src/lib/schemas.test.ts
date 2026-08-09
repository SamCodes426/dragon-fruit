import { describe, expect, it } from "vitest";

import {
  bulkSchema,
  contactSchema,
  orderSchema,
  visitSchema,
} from "@/lib/schemas";

const validOrder = {
  name: "Test Person",
  phone: "+91 98765 43210",
  email: "",
  productId: "red-dragon-fruit",
  weight: "2 KG",
  quantity: "3",
  deliveryDate: "",
  address: "12 Example Street, Example Area, Example City 000000",
  message: "",
};

describe("orderSchema", () => {
  it("accepts a well-formed request", () => {
    const result = orderSchema.safeParse(validOrder);
    expect(result.success).toBe(true);
  });

  it("coerces the quantity from a form string to a number", () => {
    const result = orderSchema.parse(validOrder);
    expect(result.quantity).toBe(3);
  });

  it("normalises an empty optional email to undefined", () => {
    expect(orderSchema.parse(validOrder).email).toBeUndefined();
  });

  it("keeps a supplied email", () => {
    const result = orderSchema.parse({ ...validOrder, email: "a@b.com" });
    expect(result.email).toBe("a@b.com");
  });

  it.each([
    ["a", "one-character name"],
    ["", "empty name"],
  ])("rejects %s", (name) => {
    expect(orderSchema.safeParse({ ...validOrder, name }).success).toBe(false);
  });

  it.each(["not a number", "12", "++123456789"])(
    "rejects the phone number %s",
    (phone) => {
      expect(orderSchema.safeParse({ ...validOrder, phone }).success).toBe(
        false,
      );
    },
  );

  it.each(["9876543210", "+91 98765 43210", "(022) 1234-5678"])(
    "accepts the phone number %s",
    (phone) => {
      expect(orderSchema.safeParse({ ...validOrder, phone }).success).toBe(
        true,
      );
    },
  );

  it("rejects a variety that is not on the farm", () => {
    const result = orderSchema.safeParse({
      ...validOrder,
      productId: "kiwi",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an order size we do not pack", () => {
    expect(
      orderSchema.safeParse({ ...validOrder, weight: "3 KG" }).success,
    ).toBe(false);
  });

  it("pushes very large quantities toward the bulk form", () => {
    const result = orderSchema.safeParse({ ...validOrder, quantity: "500" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toMatch(/bulk enquiry/i);
    }
  });

  it("rejects a fractional quantity", () => {
    expect(
      orderSchema.safeParse({ ...validOrder, quantity: "1.5" }).success,
    ).toBe(false);
  });

  it("requires a usable delivery address", () => {
    expect(
      orderSchema.safeParse({ ...validOrder, address: "somewhere" }).success,
    ).toBe(false);
  });

  it("trims whitespace from text fields", () => {
    const result = orderSchema.parse({
      ...validOrder,
      name: "  Test Person  ",
    });
    expect(result.name).toBe("Test Person");
  });
});

describe("visitSchema", () => {
  const validVisit = {
    name: "Test Person",
    phone: "9876543210",
    email: "",
    visitors: "4",
    date: "2026-09-15",
    time: "Morning (7:00 – 8:30 am)",
    purpose: "Family visit",
    message: "",
  };

  it("accepts a well-formed request", () => {
    expect(visitSchema.safeParse(validVisit).success).toBe(true);
  });

  it("requires at least one visitor", () => {
    expect(
      visitSchema.safeParse({ ...validVisit, visitors: "0" }).success,
    ).toBe(false);
  });

  it("sends very large groups to a phone call", () => {
    expect(
      visitSchema.safeParse({ ...validVisit, visitors: "500" }).success,
    ).toBe(false);
  });

  it("rejects a purpose outside the offered list", () => {
    expect(
      visitSchema.safeParse({ ...validVisit, purpose: "Wedding" }).success,
    ).toBe(false);
  });

  it("requires a date and a time", () => {
    expect(visitSchema.safeParse({ ...validVisit, date: "" }).success).toBe(
      false,
    );
    expect(visitSchema.safeParse({ ...validVisit, time: "" }).success).toBe(
      false,
    );
  });
});

describe("bulkSchema", () => {
  const validBulk = {
    name: "Test Person",
    business: "Example Cafe",
    phone: "9876543210",
    email: "orders@example.com",
    quantity: "50 kg per week",
    requirement: "Weekly supply of red-fleshed fruit for our juice counter.",
    location: "Example City",
  };

  it("accepts a well-formed enquiry", () => {
    expect(bulkSchema.safeParse(validBulk).success).toBe(true);
  });

  it("requires a real email — business enquiries need a reply address", () => {
    expect(bulkSchema.safeParse({ ...validBulk, email: "" }).success).toBe(
      false,
    );
    expect(bulkSchema.safeParse({ ...validBulk, email: "nope" }).success).toBe(
      false,
    );
  });

  it("requires enough detail in the requirement", () => {
    expect(
      bulkSchema.safeParse({ ...validBulk, requirement: "fruit" }).success,
    ).toBe(false);
  });
});

describe("contactSchema", () => {
  const validContact = {
    name: "Test Person",
    email: "test@example.com",
    phone: "",
    subject: "Question about varieties",
    message: "Which variety would you recommend for a first order?",
  };

  it("accepts a well-formed message", () => {
    expect(contactSchema.safeParse(validContact).success).toBe(true);
  });

  it("treats a blank phone as absent rather than invalid", () => {
    expect(contactSchema.parse(validContact).phone).toBeUndefined();
  });

  it("still validates a phone number when one is given", () => {
    expect(
      contactSchema.safeParse({ ...validContact, phone: "nope" }).success,
    ).toBe(false);
  });

  it("requires a message with some substance", () => {
    expect(
      contactSchema.safeParse({ ...validContact, message: "hi" }).success,
    ).toBe(false);
  });
});
