import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.API_PORT || 4000);
const HOST = process.env.API_HOST || "127.0.0.1";

const server = app.listen(PORT, HOST, () => {
  console.log("--------------------------------------");
  console.log("       NEXUS BACKEND STARTED");
  console.log("--------------------------------------");
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`API: http://${HOST}:${PORT}`);
  console.log(`Health: http://${HOST}:${PORT}/api/v1/health`);
  console.log("--------------------------------------");
});

function shutdown(signal: string) {
  console.log(`${signal} received. Closing server...`);

  server.close(() => {
    console.log("NEXUS backend stopped.");
    process.exit(0);
  });

  setTimeout(() => {
    console.error("Forced shutdown after timeout.");
    process.exit(1);
  }, 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
