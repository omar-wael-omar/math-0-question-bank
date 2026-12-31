// Embedded whiteboard explanations by question id — narration in
// Egyptian colloquial Arabic with math terms and numbers spoken in
// English, one audio segment per board step so each line appears
// exactly when the narration reaches it. Empty for now: per-question
// explanations are served lazily from public/explanations/<id>.json
// (see explanation-manifest.ts) as they are produced.
export interface ExplanationStep {
  /** Board line (LaTeX) written when this step's narration starts. */
  latex: string;
  /** Spoken mixed Egyptian/English text, also shown as caption. */
  caption: string;
  /** Segment audio as a data URI. */
  audio: string;
  /** Segment duration in seconds (measured). */
  duration: number;
}
export interface Explanation { steps: ExplanationStep[] }
export const EXPLANATIONS: Record<string, Explanation> = {};
