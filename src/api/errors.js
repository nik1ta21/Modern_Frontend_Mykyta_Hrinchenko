/**
 * Backend errors come as {"error": "..."}. Network errors have no body,
 * so the fallback text is shown for them.
 */
export const getErrorMessage = (error, fallback) => error?.error || fallback;
