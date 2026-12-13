const baseUrl = process.argv[2] || "http://localhost:3000";

const checks = [
  { name: "Home endpoint", path: "/" },
  { name: "Health endpoint", path: "/api/health" },
  { name: "Readiness endpoint", path: "/api/ready" },
  { name: "Internships endpoint", path: "/api/internships" }
];

let failed = false;

async function run() {
  console.log(`Smoke testing: ${baseUrl}`);

  for (const check of checks) {
    try {
      const response = await fetch(`${baseUrl}${check.path}`);

      if (!response.ok) {
        failed = true;
        console.log(`FAIL ${check.name}: HTTP ${response.status}`);
      } else {
        console.log(`PASS ${check.name}: HTTP ${response.status}`);
      }
    } catch (error) {
      failed = true;
      console.log(`FAIL ${check.name}: ${error.message}`);
    }
  }

  if (failed) {
    process.exitCode = 1;
  } else {
    console.log("\nAll smoke checks passed!");
  }
}

run();
