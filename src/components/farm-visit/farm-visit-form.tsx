"use client";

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
import { visitPurposes } from "@/data/content";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import { visitSchema } from "@/lib/schemas";

const purposeOptions = visitPurposes.map((purpose) => ({
  value: purpose,
  label: purpose,
}));

const timeOptions = [
  { value: "Morning (7:00 – 8:30 am)", label: "Morning · 7:00 – 8:30 am" },
  {
    value: "Late morning (8:30 – 10:00 am)",
    label: "Late morning · 8:30 – 10:00 am",
  },
  { value: "Afternoon (4:00 – 5:00 pm)", label: "Afternoon · 4:00 – 5:00 pm" },
  { value: "Evening (5:00 – 6:00 pm)", label: "Evening · 5:00 – 6:00 pm" },
];

export function FarmVisitForm() {
  const {
    status,
    errors,
    formError,
    delivered,
    handleSubmit,
    reset,
    isSubmitting,
  } = useEnquiryForm({ schema: visitSchema, kind: "visit" });

  if (status === "success") {
    return (
      <FormSuccess
        title="Visit request received"
        description="Thank you — we'll confirm your slot and share directions to the farm. Mornings fill up quickly during harvest weeks."
        delivered={delivered}
        onReset={reset}
        resetLabel="Request another visit"
        whatsappTopic="visit"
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

      <FieldGrid>
        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email}
        />
        <TextField
          name="visitors"
          label="Number of visitors"
          type="number"
          inputMode="numeric"
          min={1}
          max={60}
          defaultValue={2}
          required
          error={errors.visitors}
        />
      </FieldGrid>

      <FieldGrid>
        <TextField
          name="date"
          label="Preferred date"
          type="date"
          required
          error={errors.date}
        />
        <SelectField
          name="time"
          label="Preferred time"
          required
          options={timeOptions}
          placeholder="Choose a slot"
          error={errors.time}
        />
      </FieldGrid>

      <SelectField
        name="purpose"
        label="Purpose of visit"
        required
        options={purposeOptions}
        placeholder="Choose a purpose"
        error={errors.purpose}
      />

      <TextAreaField
        name="message"
        label="Anything we should plan for?"
        placeholder="Group size, ages, accessibility needs, what you'd most like to see…"
        rows={3}
        error={errors.message}
      />

      {formError ? <FormErrorBanner message={formError} /> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SubmitButton isSubmitting={isSubmitting}>
          Request a farm visit
        </SubmitButton>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Visits are free. We&apos;ll confirm your slot before you travel.
        </p>
      </div>
    </form>
  );
}
