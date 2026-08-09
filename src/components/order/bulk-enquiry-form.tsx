"use client";

import { FieldGrid, TextAreaField, TextField } from "@/components/forms/fields";
import {
  FormErrorBanner,
  FormSuccess,
  SubmitButton,
} from "@/components/forms/form-status";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import { bulkSchema } from "@/lib/schemas";

export function BulkEnquiryForm() {
  const {
    status,
    errors,
    formError,
    delivered,
    handleSubmit,
    reset,
    isSubmitting,
  } = useEnquiryForm({ schema: bulkSchema, kind: "bulk" });

  if (status === "success") {
    return (
      <FormSuccess
        title="Enquiry received"
        description="Thank you — we'll come back with availability, grades and rates for your requirement, usually within a working day."
        delivered={delivered}
        onReset={reset}
        resetLabel="Send another enquiry"
        whatsappTopic="bulk"
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <FieldGrid>
        <TextField
          name="name"
          label="Contact name"
          autoComplete="name"
          placeholder="Full name"
          required
          error={errors.name}
        />
        <TextField
          name="business"
          label="Business name"
          autoComplete="organization"
          placeholder="Restaurant, hotel, retailer…"
          required
          error={errors.business}
        />
      </FieldGrid>

      <FieldGrid>
        <TextField
          name="phone"
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91 00000 00000"
          required
          error={errors.phone}
        />
        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="orders@yourbusiness.com"
          required
          error={errors.email}
        />
      </FieldGrid>

      <FieldGrid>
        <TextField
          name="quantity"
          label="Quantity required"
          placeholder="e.g. 50 kg per week"
          required
          error={errors.quantity}
        />
        <TextField
          name="location"
          label="Delivery location"
          placeholder="City or area"
          required
          error={errors.location}
        />
      </FieldGrid>

      <TextAreaField
        name="requirement"
        label="Your requirement"
        placeholder="Varieties, grade and size, frequency, packaging, when you need to start…"
        rows={4}
        required
        error={errors.requirement}
      />

      {formError ? <FormErrorBanner message={formError} /> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SubmitButton isSubmitting={isSubmitting}>
          Enquire for bulk orders
        </SubmitButton>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Regular supply is planned around the harvest cycle — early notice
          helps.
        </p>
      </div>
    </form>
  );
}
