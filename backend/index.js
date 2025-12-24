const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const setupSocket = require("./socket");

const app = express();
app.use(cors({
  origin: "*", 
  methods: ["GET", "POST"]
}));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

setupSocket(io);

app.get("/", (req, res) => {
  res.send("Live Polling Backend Running");
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Backend running on port ${PORT}`)
);
