import { io } from "socket.io-client";

export const socket = io("https://polling-system-intervu.onrender.com", {
  transports: ["websocket"],
});
