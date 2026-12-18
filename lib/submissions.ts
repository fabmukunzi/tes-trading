/**
 * In-memory submission store for the prototype.
 * There is no backend yet: replace `saveSubmission` with a server action or API call later.
 */
export type Submission = {
  id: string;
  kind: "application" | "visit" | "wholesale" | "demo" | "contact" | "product-enquiry";
  payload: Record<string, unknown>;
  createdAt: string;
};

const submissions: Submission[] = [];

export function saveSubmission(kind: Submission["kind"], payload: Record<string, unknown>): Submission {
  const submission: Submission = {
    id: `${kind.slice(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    kind,
    payload,
    createdAt: new Date().toISOString(),
  };
  submissions.push(submission);
  if (process.env.NODE_ENV !== "production") {
    console.info("[prototype] submission stored in memory", submission);
  }
  return submission;
}

export function listSubmissions() {
  return [...submissions];
}
