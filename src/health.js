const express = require("express");

function healthRouter(db, options = {}) {
  const router = express.Router();

  router.get("/health", (req, res) => {
    res.json({
      status: "ok",
      data: {
        version: options.version || "1.0.0",
        timestamp: new Date().toISOString()
      }
    });
  });

  router.get("/ready", (req, res) => {
    try {
      db.prepare("SELECT 1").get();

      res.json({
        status: "ok",
        data: { ready: true }
      });
    } catch (error) {
      res.status(503).json({
        status: "error",
        error: { code: "NOT_READY" }
      });
    }
  });

  return router;
}

module.exports = { healthRouter };
