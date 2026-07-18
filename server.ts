import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";
import type { Encounter } from "./src/types/combat";
import type { DiceRoll } from "./src/types/dice";

const port = Number(process.env.PORT) || 3000;
const dev = process.env.NODE_ENV !== "production";

const app = next({ dev });
const handle = app.getRequestHandler();

// In-memory only, per spec v1: encounters live and die with this process.
const encounters = new Map<string, Encounter>();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => handle(req, res));

  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    console.log(`[socket] connected: ${socket.id}`);

    // A client (GM or player) joins the room for one encounter. If that
    // encounter already has state (e.g. a late-joining player, or a GM who
    // refreshed mid-fight), send it back immediately.
    socket.on("encounter:join", (encounterId: string) => {
      socket.join(encounterId);
      const existing = encounters.get(encounterId);
      if (existing) {
        socket.emit("encounter:state", existing);
      }
    });

    // Only the GM view emits this. The server stores it as the source of
    // truth and relays it to everyone else in the room (players).
    socket.on("encounter:update", (encounter: Encounter) => {
      encounters.set(encounter.id, encounter);
      socket.to(encounter.id).emit("encounter:state", encounter);
    });

    socket.on("dice:roll", ({ encounterId, sides }: { encounterId: string; sides: number }) =>{
      const roll: DiceRoll = {
        id: crypto.randomUUID(),
        sides,
        result: Math.floor(Math.random() * sides) + 1, 
        at: Date.now(),
      };
      io.to(encounterId).emit("dice:rolled", roll);
    });

    socket.on("disconnect", () => {
      console.log(`[socket] disconnected: ${socket.id}`);
    });
  });

  httpServer.listen(port, () => {
    console.log(`> Ready on http://localhost:${port}`);
  });
});
