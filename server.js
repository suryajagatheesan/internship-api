const express = require("express");
const cors = require("cors");
const internshipRoutes = require("./routes");
const db = require("./database");

const { requestId } = require("./src/request-id");
const { createLogger, requestLogger } = require("./src/logger");
const { healthRouter } = require("./src/health");

const app = express();

const logger = createLogger({
  level: process.env.LOG_LEVEL || "info"
});

app.disable("x-powered-by");

app.use(requestId());
app.use(cors());
app.use(express.json());

app.use("/api", healthRouter(db));
app.use(requestLogger(logger));

app.get("/", (req, res) => {
  res.json({
    message: "Internship Management API is running!"
  });
});

app.use("/api/internships", internshipRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    request_id: req.id
  });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    logger.info("server_started", { port: PORT });
  });
}

module.exports = app;
