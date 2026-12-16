// Shared by the API (to validate) and the widget (to render).

export interface Citation {
  n: number;
  id: string;
  title: string;
  anchor: string;
}

export interface AskResponse {
  mode: 'llm' | 'retrieval';
  answer: string;
  citations: Citation[];
  intent: string;
  retrieved: number;
  latencyMs: number;
}

const MARKER = /\[(\d+)\]/g;

/** Every [n] marker in the text, in order of first appearance. */
export const citedNumbers = (text: string) => [...new Set([...text.matchAll(MARKER)].map((m) => Number(m[1])))];

/** Split text into plain strings and citation numbers, for rendering. */
export const splitCitations = (text: string): (string | number)[] =>
  text.split(/(\[\d+\])/).map((part) => {
    const m = part.match(/^\[(\d+)\]$/);
    return m ? Number(m[1]) : part;
  });
