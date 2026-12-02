type Props = { data: Record<string, unknown> | Array<Record<string, unknown>> };

/** Renders structured data. "<" is escaped so content cannot break out of the script tag. */
export default function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
