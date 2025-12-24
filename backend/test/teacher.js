const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

socket.on("connect", () => {
  console.log("Teacher connected");

  // Create poll after 2 sec
  setTimeout(() => {
    socket.emit("create_poll", {
      question: "Your favorite language?",
      options: ["Java", "C++", "JavaScript", "Python"],
      duration: 15, // short for testing
    });
  }, 2000);
});

socket.on("new_poll", (poll) => {
  console.log("📊 New Poll:", poll);
});

socket.on("timer", (t) => {
  console.log("⏱ Time left:", t);
});

socket.on("results_update", (res) => {
  console.log("📈 Live Results:", res);
});

socket.on("poll_ended", (finalRes) => {
  console.log("✅ Poll Ended. Final Results:", finalRes);
});
