const sensitiveKeys = /password|token|authorization|cookie|secret|email/i;

function redact(value) {
  if (Array.isArray(value)) return value.map(redact);

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, val]) => [
        key,
        sensitiveKeys.test(key) ? "[redacted]" : redact(val)
      ])
    );
  }

  return value;
}

function createLogger(options = {}) {
  const levels = { debug: 10, info: 20, warn: 30, error: 40 };
  const level = options.level || "info";
  const write = options.write || (line => process.stdout.write(line + "\n"));
  const now = options.now || (() => new Date().toISOString());

  function log(name, msg, data = {}) {
    if (levels[name] < (levels[level] || 20)) return;

    write(JSON.stringify({
      time: now(),
      level: name,
      msg,
      ...redact(data)
    }));
  }

  return {
    debug: (msg, data) => log("debug", msg, data),
    info: (msg, data) => log("info", msg, data),
    warn: (msg, data) => log("warn", msg, data),
    error: (msg, data) => log("error", msg, data)
  };
}

function requestLogger(logger) {
  return (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
      logger.info("request", {
        request_id: req.id,
        method: req.method,
        path: req.path,
        status: res.statusCode,
        duration_ms: Date.now() - start
      });
    });

    next();
  };
}

module.exports = { redact, createLogger, requestLogger };
