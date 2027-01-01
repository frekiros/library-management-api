// Express 4 does not automatically forward rejected async route handlers.
module.exports = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
