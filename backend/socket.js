const pollManager = require("./pollManager");

function setupSocket(io) {
  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    // Student joins
    socket.on("join_student", (name) => {
      pollManager.students[socket.id] = name;
      io.emit("students_update", pollManager.students);

      if (pollManager.activePoll) {
        socket.emit("new_poll", pollManager.activePoll);
        socket.emit("timer", pollManager.timeLeft);
      }
    });
    socket.on("get_poll_history", () => {
      socket.emit("poll_history", pollManager.getHistory());
    });

    socket.on("kick_student", (socketId) => {
      io.to(socketId).emit("kicked_out");
      io.sockets.sockets.get(socketId)?.disconnect(true);
    });
    socket.on("chat_message", ({ name, message }) => {
      io.emit("chat_message", { name, message });
    });

    // Teacher creates poll
    socket.on("create_poll", ({ question, options, duration = 60, correctAnswer }) => {
      if (!pollManager.canCreatePoll()) {
        socket.emit("poll_error", "Previous poll still active");
        return;
      }

      pollManager.createPoll({ question, options,correctAnswer }, duration);
      io.emit("new_poll", pollManager.activePoll);
      startTimer(io);
    });

    // Student submits answer
    socket.on("submit_answer", ({ option }) => {
      const ok = pollManager.submitAnswer(socket.id, option);
      if (!ok) return;


      if (pollManager.allAnswered()) {
        endPoll(io);
      }
    });

    socket.on("disconnect", () => {
      pollManager.removeStudent(socket.id);
      io.emit("students_update", pollManager.students);

      if (pollManager.allAnswered()) {
        endPoll(io);
      }
    });
  });
}

// ⏱ Timer
function startTimer(io) {
  clearInterval(pollManager.timer);

  pollManager.timer = setInterval(() => {
    pollManager.timeLeft--;
    io.emit("timer", pollManager.timeLeft);

    if (pollManager.timeLeft <= 0) {
      endPoll(io);
    }
  }, 1000);
}

function endPoll(io) {
  clearInterval(pollManager.timer);
  const finalResults = pollManager.getResults();
  pollManager.saveToHistory(finalResults);
  io.emit("poll_ended", finalResults);
  pollManager.reset();
}

module.exports = setupSocket;
