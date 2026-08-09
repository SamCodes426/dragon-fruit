"use client";

import * as React from "react";

import {
  FieldGrid,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/forms/fields";
import {
  FormErrorBanner,
  FormSuccess,
  SubmitButton,
} from "@/components/forms/form-status";
import { WEIGHT_OPTIONS, products } from "@/data/products";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import { orderSchema } from "@/lib/schemas";

const productOptions = products.map((product) => ({
  value: product.id,
  label: product.available
    ? product.name
    : `${product.name} — out of season (join waitlist)`,
}));

export function OrderForm({ defaultProductId }: { defaultProductId?: string }) {
  const {
    status,
    errors,
    formError,
    delivered,
    handleSubmit,
    reset,
    isSubmitting,
  } = useEnquiryForm({ schema: orderSchema, kind: "order" });

  const [productId, setProductId] = React.useState(
    defaultProductId ?? products[0]?.id ?? "",
  );

  // Order sizes differ by variety, so the second select follows the first.
  const selected = products.find((product) => product.id === productId);
  const weightOptions = (selected?.weights ?? WEIGHT_OPTIONS).map((weight) => ({
    value: weight,
    label: weight,
  }));

  if (status === "success") {
    return (
      <FormSuccess
        title="Order request received"
        description="Thank you — we'll confirm availability, the harvest date and the final amount before anything is picked or packed."
        delivered={delivered}
        onReset={reset}
        resetLabel="Place another request"
        whatsappTopic="order"
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <FieldGrid>
        <TextField
          name="name"
          label="Your name"
          autoComplete="name"
          placeholder="Full name"
          required
          error={errors.name}
        />
        <TextField
          name="phone"
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91 00000 00000"
          required
          error={errors.phone}
        />
      </FieldGrid>

      <TextField
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        hint="Only if you'd like a written confirmation."
        error={errors.email}
      />

      <FieldGrid>
        <SelectField
          name="productId"
          label="Variety"
          required
          options={productOptions}
          value={productId}
          onChange={(event) => setProductId(event.target.value)}
          error={errors.productId}
        />
        <SelectField
          name="weight"
          label="Order size"
          required
          options={weightOptions}
          placeholder="Choose a size"
          error={errors.weight}
        />
      </FieldGrid>

      <FieldGrid>
        <TextField
          name="quantity"
          label="How many boxes?"
          type="number"
          inputMode="numeric"
          min={1}
          max={200}
          defaultValue={1}
          required
          error={errors.quantity}
        />
        <TextField
          name="deliveryDate"
          label="Preferred delivery date"
          type="date"
          hint="We harvest to order, so please allow a couple of days."
          error={errors.deliveryDate}
        />
      </FieldGrid>

      <TextAreaField
        name="address"
        label="Delivery address"
        placeholder="House / street, area, city, state, PIN code"
        autoComplete="street-address"
        rows={3}
        required
        error={errors.address}
      />

      <TextAreaField
        name="message"
        label="Anything else we should know?"
        placeholder="Ripeness preference, gift note, delivery instructions…"
        rows={3}
        error={errors.message}
      />

      {formError ? <FormErrorBanner message={formError} /> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SubmitButton isSubmitting={isSubmitting}>
          Place order request
        </SubmitButton>
        <p className="text-xs leading-relaxed text-muted-foreground">
          No payment is taken here. We&apos;ll confirm price and availability
          before your fruit is picked.
        </p>
      </div>
    </form>
  );
}
