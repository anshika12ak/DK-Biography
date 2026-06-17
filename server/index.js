const http = require("node:http");
const { loadEnv } = require("./env");
const { createApp } = require("./app");

loadEnv();

const port = Number(process.env.PORT) || 5000;
const app = createApp();
const server = http.createServer(app.handler);

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

function shutdown() {
  server.close(() => {
    app.close();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
