const { io } = require("socket.io-client");

const name = process.argv[2] || "Student";
const socket = io("http://localhost:5000");

socket.on("connect", () => {
  console.log(`${name} connected`);
  socket.emit("join_student", name);
});

socket.on("new_poll", (poll) => {
  console.log(`📝 ${name} received poll:`, poll.question);

  // Random answer after 3 sec
  setTimeout(() => {
    const opt =
      poll.options[Math.floor(Math.random() * poll.options.length)];
    console.log(`${name} answering:`, opt);
    socket.emit("submit_answer", { option: opt });
  }, 3000);
});

socket.on("timer", (t) => {
  console.log(`${name} time left:`, t);
});

socket.on("poll_ended", (res) => {
  console.log(`${name} sees final:`, res);
});
