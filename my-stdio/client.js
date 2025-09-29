import { spawn } from "child_process";
import { initializeCommon } from "./utils.js";

const server = spawn("node", ["server.js"]);

server.stdout.on("data", (data) => {
  console.log(`AI： ${data.toString()}`);
});

const request = initializeCommon.req

// server.stdin.write(JSON.stringify(request));

process.stdin.on("data", (data) => {
  server.stdin.write(JSON.stringify(data));
});

