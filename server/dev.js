const { spawn } = require("node:child_process");

const processes = [
  spawn("npm", ["run", "server"], { shell: true, stdio: "inherit" }),
  spawn("npm", ["start"], { shell: true, stdio: "inherit" }),
];

let shuttingDown = false;

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  processes.forEach((child) => child.kill());
  process.exit(exitCode);
}

processes.forEach((child) => {
  child.on("exit", (code) => {
    if (!shuttingDown && code) shutdown(code);
  });
});

process.on("SIGINT", () => shutdown());
process.on("SIGTERM", () => shutdown());
