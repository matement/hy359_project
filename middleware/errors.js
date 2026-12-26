// Errors in the agreed format: { "error": { "code": "...", "message": "..." } }
// Temporary: A1 owns the final error handling. Keep this shape when replacing it.

// fields (optional): { fieldName: "what is wrong" }, so a form can show each
// message next to its input. It is an extra key; code and message are always there.
class ApiError extends Error {
  constructor(status, code, message, fields) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

// Unknown /api paths get a JSON 404 rather than Express's HTML page.
function notFound(req, res) {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'No such endpoint.' } });
}

// Last middleware: turns any error into the agreed JSON.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) {
    const error = { code: err.code, message: err.message };
    if (err.fields) error.fields = err.fields;
    return res.status(err.status).json({ error });
  }
  // Body that is not valid JSON (thrown by express.json()).
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { code: 'BAD_JSON', message: 'The request body is not valid JSON.' } });
  }
  console.error(err);
  res.status(500).json({ error: { code: 'SERVER_ERROR', message: 'Something went wrong on the server.' } });
}

module.exports = { ApiError, notFound, errorHandler };
