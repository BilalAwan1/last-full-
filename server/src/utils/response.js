/**
 * Consistent JSON response shape across the API.
 * success: boolean
 * data: any
 * message: string (optional)
 * errors: array or object (optional)
 */
function apiResponse(success, data = null, message = undefined, errors = undefined) {
  const payload = { success };
  if (data !== undefined) payload.data = data;
  if (message !== undefined) payload.message = message;
  if (errors !== undefined) payload.errors = errors;
  return payload;
}

// Helper to create HTTP error objects with status, message, optional errors
function httpError(status, message, errors) {
  const err = new Error(message);
  err.status = status;
  if (errors) err.errors = errors;
  return err;
}

module.exports = { apiResponse, httpError };

