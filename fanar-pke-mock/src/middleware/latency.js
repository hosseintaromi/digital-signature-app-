module.exports =
  (delayMs = 500) =>
  (req, res, next) => {
    setTimeout(next, delayMs);
  };
