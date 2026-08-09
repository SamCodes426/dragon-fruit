/**
 * Emits a JSON-LD block.
 *
 * The payload is serialised with `JSON.stringify`, and `<` is escaped so a
 * stray closing tag inside a string can never break out of the script element.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
