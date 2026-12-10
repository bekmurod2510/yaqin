/** What a form action sends back to its form: an error to show, or a success note. */
export type FormState = { error?: string; ok?: string } | undefined;
