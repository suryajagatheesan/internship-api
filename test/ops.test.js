const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");
const { redact, createLogger } = require("../src/logger");

async function startServer(t) {
  const server = app.listen(0);
  await new Promise(resolve => server.once("listening", resolve));

  t.after(() => new Promise(resolve => server.close(resolve)));

  return `http://127.0.0.1:${server.address().port}`;
}

test("logger hides sensitive information", () => {
  const result = redact({
    username: "Surya",
    password: "secret123",
    nested: { token: "abc" }
  });

  assert.equal(result.password, "[redacted]");
  assert.equal(result.nested.token, "[redacted]");
  assert.equal(result.username, "Surya");
});

test("logger writes valid JSON", () => {
  const lines = [];
  const logger = createLogger({
    write: line => lines.push(line)
  });

  logger.info("test_event", { status: "ok" });

  assert.equal(lines.length, 1);
  assert.equal(JSON.parse(lines[0]).msg, "test_event");
});

test("health endpoint works", async t => {
  const base = await startServer(t);
  const response = await fetch(`${base}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, "ok");
});

test("readiness endpoint works", async t => {
  const base = await startServer(t);
  const response = await fetch(`${base}/api/ready`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.data.ready, true);
});

test("request ID header is returned", async t => {
  const base = await startServer(t);
  const response = await fetch(`${base}/api/health`);

  assert.ok(response.headers.get("x-request-id"));
});
