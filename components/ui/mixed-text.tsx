import { Fragment } from "react";

/** An Arabic word, optionally hyphen-joined (ج-ل-س). Marks included. */
const ARABIC_RUN = /[؀-ۿݐ-ݿ]+(?:-[؀-ۿݐ-ݿ]+)*/g;

/**
 * English prose with inline Arabic (D32 bidi fix). Without isolation, two
 * Arabic words separated by an arrow ("فَعَلَ → جَلَسَ") merge into one
 * right-to-left run and the transformation reads backwards. Each Arabic word
 * is wrapped in its own <bdi>, so the sentence keeps its English order.
 */
export function MixedText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(ARABIC_RUN)) {
    const at = match.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push(
      <bdi key={at} dir="rtl">
        {match[0]}
      </bdi>,
    );
    last = at + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}
