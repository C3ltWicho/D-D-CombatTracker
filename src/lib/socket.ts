import { io, type Socket } from "socket.io-client";

let socket: Socket | undefined;

// Singleton so every component in a tab shares one connection instead of
// opening a new socket per render.
export function getSocket(): Socket {
  if (!socket) {
    socket = io();
  }
  return socket;
}
