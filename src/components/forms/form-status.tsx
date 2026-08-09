"use client";

import { AlertCircle, Check, Loader2 } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { whatsappUrl, type WhatsAppTopic } from "@/data/farm";
import { cn } from "@/lib/utils";

type FormSuccessProps = {
  title: string;
  description: string;
  /** `false` when no API endpoint is configured yet. */
  delivered: boolean;
  onReset: () => void;
  resetLabel: string;
  whatsappTopic?: WhatsAppTopic;
};

/**
 * Confirmation panel shown in place of the form.
 *
 * When no backend is wired up it says so, rather than implying the enquiry
 * reached the farm. Remove nothing — the notice disappears on its own once
 * `enquiryEndpoints` is configured.
 */
export function FormSuccess({
  title,
  description,
  delivered,
  onReset,
  resetLabel,
  whatsappTopic = "general",
}: FormSuccessProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      tabIndex={-1}
      className="rounded-organic border bg-surface p-8 text-center focus:outline-none sm:p-10"
    >
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-leaf/12 text-leaf">
        <Check className="size-7" aria-hidden />
      </span>

      <h3 className="mt-6 text-2xl">{title}</h3>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
        {description}
      </p>

      {!delivered ? (
        <p className="mx-auto mt-6 max-w-md rounded-2xl bg-muted px-5 py-4 text-left text-sm leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground">Demo mode:</strong>{" "}
          this site has no order backend connected yet, so nothing was actually
          sent. Please send your request over WhatsApp in the meantime — or ask
          your developer to configure{" "}
          <code className="font-mono text-xs">enquiryEndpoints</code>.
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={whatsappUrl(whatsappTopic)}
          target="_blank"
          rel="noreferrer noopener"
        >
          <Button variant="accent">Send on WhatsApp</Button>
        </a>
        <Button variant="outline" onClick={onReset}>
          {resetLabel}
        </Button>
      </div>
    </div>
  );
}

export function FormErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
    >
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>{message}</p>
    </div>
  );
}

export function SubmitButton({
  isSubmitting,
  children,
  className,
  ...props
}: React.ComponentProps<typeof Button> & { isSubmitting: boolean }) {
  return (
    <Button
      type="submit"
      size="lg"
      variant="accent"
      disabled={isSubmitting}
      aria-busy={isSubmitting}
      className={cn("w-full sm:w-auto", className)}
      {...props}
    >
      {isSubmitting ? (
        <>
          <Loader2 className="animate-spin" aria-hidden />
          Sending…
        </>
      ) : (
        children
      )}
    </Button>
  );
}
