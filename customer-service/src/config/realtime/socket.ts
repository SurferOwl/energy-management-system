import { Server } from "socket.io";
import type { Server as HTTPServer } from "http";
import { getSupportAnswer } from "../../utils/support/aiSupport.js";

type SocketUser = { userId: number; role: string };

let ioInstance: Server | null = null;

export function initSocket(httpServer: HTTPServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: ["http://frontend.ehousing.local"],
      credentials: false
    },
  });

  ioInstance = io;

  io.use((socket, next) => {
    const { userId, role } = socket.handshake.auth as any;

    if (!userId || !role) {
      return next(new Error("userId and role required"));
    }

    socket.data = { userId: Number(userId), role: String(role) };
    next();
  });

  io.on("connection", (socket) => {
    const { userId, role } = socket.data as SocketUser;
    console.log(`Socket connected: ${userId} (${role})`);

    socket.join(`user:${userId}`);

    socket.on("chat:send", (payload: { to: number; content: string }) => {
      const { to, content } = payload || {};
      if (!to || !content?.trim()) return;

      console.log(`User ${userId} sending message to ${to}: ${content}`);

      const msg = {
        id: Date.now(),
        sender: userId,
        receiver: to,
        text: content.trim(),
        date: new Date().toISOString(),
      };

      io.to(`user:${to}`).emit("chat:message", msg);

      io.to(`user:${userId}`).emit("chat:message", msg);
    });

    socket.on("support:ask", async (payload: { question: string }) => {
      try {
        console.log("support:ask RECEIVED from", userId, "payload:", payload);

        const question = payload?.question?.trim();
        if (!question) {
          console.log("support:ask: empty question, ignoring");
          return;
        }

        const result = await getSupportAnswer(question);

        console.log("support:ask ANSWER result:", result);

        const aiMsg = {
          id: Date.now(),
          sender: 0,
          receiver: Number(userId),
          text: result.answer,
          date: new Date().toISOString(),
          source: result.source
        };

        io.to(`user:${userId}`).emit("chat:message", aiMsg);
        console.log("support:ask EMITTED chat:message to user:", userId);
      } catch (err) {
        console.error("support:ask handler ERROR:", err);
      }
    });
  });

  return io;
}

export function getIO(): Server {
  if (!ioInstance) {
    throw new Error("Socket.IO not initialized yet");
  }
  return ioInstance;
}