import { Fragment } from "react";

/** Reemplaza `**texto**` por <strong>texto</strong>. No hace falta un parser de markdown completo. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const isBold = part.startsWith("**") && part.endsWith("**");
        return (
          <Fragment key={i}>
            {isBold ? <strong>{part.slice(2, -2)}</strong> : part}
          </Fragment>
        );
      })}
    </>
  );
}
