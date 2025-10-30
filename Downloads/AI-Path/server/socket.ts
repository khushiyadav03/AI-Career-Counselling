import { Server as SocketServer } from "socket.io";
import { Server as HTTPServer } from "http";
import { SAMPLE_CONVERSATIONS, SAMPLE_USERS } from "@shared/mockData";

export interface SocketUser {
  userId: string;
  socketId: string;
  fullName: string;
}

export function initializeSocket(httpServer: HTTPServer) {
  const io = new SocketServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  const connectedUsers = new Map<string, SocketUser>();

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // User joins with their ID
    socket.on("user_connected", (userId: string, fullName: string) => {
      connectedUsers.set(userId, {
        userId,
        socketId: socket.id,
        fullName,
      });
      io.emit("users_online", Array.from(connectedUsers.values()));
      socket.emit("connection_success", { userId, socketId: socket.id });
    });

    // Send message
    socket.on("send_message", (data: { senderId: string; receiverId: string; content: string }) => {
      const { senderId, receiverId, content } = data;
      const receiver = connectedUsers.get(receiverId);

      const message = {
        id: `msg_${Date.now()}`,
        senderId,
        receiverId,
        content,
        timestamp: new Date().toISOString(),
        read: !!receiver,
      };

      // Send to receiver if online
      if (receiver) {
        io.to(receiver.socketId).emit("receive_message", message);
      }

      // Confirm send to sender
      socket.emit("message_sent", message);
    });

    // Typing indicator
    socket.on("user_typing", (data: { senderId: string; receiverId: string; isTyping: boolean }) => {
      const receiver = connectedUsers.get(data.receiverId);
      if (receiver) {
        io.to(receiver.socketId).emit("user_typing_update", {
          userId: data.senderId,
          isTyping: data.isTyping,
        });
      }
    });

    // Mark message as read
    socket.on("mark_as_read", (messageId: string) => {
      io.emit("message_read", { messageId });
    });

    // User disconnected
    socket.on("disconnect", () => {
      let userId = "";
      for (const [id, user] of connectedUsers) {
        if (user.socketId === socket.id) {
          userId = id;
          connectedUsers.delete(id);
          break;
        }
      }
      io.emit("users_online", Array.from(connectedUsers.values()));
      console.log(`User disconnected: ${userId}`);
    });

    // Get online users
    socket.emit("users_online", Array.from(connectedUsers.values()));
  });

  return io;
}
