import { createServer } from "./server/index.ts";

const { app, httpServer } = createServer();
const port = process.env.PORT || 8080;

httpServer.listen(port, () => {
  console.log(`🚀 MindPath API server running on port ${port}`);
  console.log(`📱 API: http://localhost:${port}/api`);
  console.log(`💬 WebSocket: ws://localhost:${port}/socket.io`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("🛑 Received SIGTERM, shutting down gracefully");
  httpServer.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("🛑 Received SIGINT, shutting down gracefully");
  httpServer.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});