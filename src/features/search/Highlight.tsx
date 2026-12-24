import { normalize } from '@/utils/format';

/** Destaca no texto os trechos que correspondem à busca, ignorando acentos e maiúsculas. */
export function Highlight({ text, query }: { text: string; query: string }) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return <>{text}</>;

  const normalized = normalize(text);
  const marks = new Array<boolean>(text.length).fill(false);
  for (const term of terms) {
    let index = normalized.indexOf(term);
    while (index !== -1) {
      for (let i = index; i < index + term.length; i++) marks[i] = true;
      index = normalized.indexOf(term, index + term.length);
    }
  }

  const parts: { text: string; mark: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const last = parts[parts.length - 1];
    if (last && last.mark === marks[i]) last.text += text[i];
    else parts.push({ text: text[i], mark: marks[i] });
  }

  return <>{parts.map((part, index) => (part.mark ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>))}</>;
}
