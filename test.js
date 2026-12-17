const app = require("./server");

async function runTests() {
  console.log("Running application tests...");

  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthResponse = await fetch(`${baseUrl}/health`);
    const health = await healthResponse.json();

    if (!healthResponse.ok || health.status !== "UP") {
      throw new Error("Health endpoint test failed");
    }

    const pageResponse = await fetch(baseUrl);
    const page = await pageResponse.text();

    if (!pageResponse.ok || !page.includes("Saffron Courtyard")) {
      throw new Error("UI route test failed");
    }

    for (const file of ["/styles.css", "/app.js"]) {
      const assetResponse = await fetch(`${baseUrl}${file}`);
      await assetResponse.text();
      if (!assetResponse.ok) {
        throw new Error(`Static file test failed: ${file}`);
      }
    }

    const orderResponse = await fetch(`${baseUrl}/api/order`);
    const order = await orderResponse.json();

    if (!orderResponse.ok || order.stages.length !== 6) {
      throw new Error("Order API test failed");
    }

    console.log("All tests passed");
  } finally {
    server.close();
  }
}

runTests().catch((error) => {
  console.error(error.message);
  process.exit(1);
});