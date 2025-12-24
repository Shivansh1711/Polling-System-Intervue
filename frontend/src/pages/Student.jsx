import { useEffect, useState } from "react";
import { socket } from "../socket"; 

export default function Student() {
  // --- UI State ---
  const [joined, setJoined] = useState(false);
  const [kicked, setKicked] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [isSubmitted, setIsSubmitted] = useState(false); 
  // --- Real-Time Data State ---
  const [studentName, setStudentName] = useState("");
  const [poll, setPoll] = useState(null); 
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [results, setResults] = useState(null);
  const [participants, setParticipants] = useState({});
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // --- Socket Listeners ---
  useEffect(() => {

    socket.on("new_poll", (data) => {
      setPoll(data);
      setResults(null);
      setSelectedAnswer(null);
      setIsSubmitted(false);
    });

    socket.on("timer", (time) => {
      setTimeLeft(time);
    });

    socket.on("poll_ended", (finalResults) => {
      setResults(finalResults);
    });



    socket.on("students_update", (studentsObj) => {
      setParticipants(studentsObj);
    });

    socket.on("chat_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("kicked_out", () => {
      setKicked(true);
    });

    return () => {
      socket.off("new_poll");
      socket.off("timer");
      socket.off("poll_ended");
      socket.off("results_update");
      socket.off("students_update");
      socket.off("chat_message");
      socket.off("kicked_out");
    };
  }, []);

  // --- Action Handlers ---
  const handleNameSubmit = () => {
    if (!studentName.trim()) return alert("Please enter your name");
    socket.emit("join_student", studentName);
    setJoined(true);
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return alert("Please select an answer");
    socket.emit("submit_answer", { option: selectedAnswer });
    setIsSubmitted(true); // Mark as submitted
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    const msgData = { name: studentName, message: message };
    socket.emit("chat_message", msgData);
    setMessage("");
  };

  // --- Conditional Rendering ---

  if (kicked) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#F2F2F2" }}
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600">
            You have been removed from the session.
          </h2>
        </div>
      </div>
    );
  }

  // 1. Name Entry View
  if (!joined) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: "#F2F2F2" }}
      >
        <div className="w-full max-w-xl">
          <div className="flex justify-center mb-8">
            <div
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-medium"
              style={{ backgroundColor: "#7765DA" }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Intervue Poll
            </div>
          </div>

          <div
            className="rounded-lg p-10 shadow-lg"
            style={{ backgroundColor: "white" }}
          >
            <h1
              className="text-3xl font-bold text-center mb-3"
              style={{ color: "#373737" }}
            >
              Let's <span className="font-bold">Get Started</span>
            </h1>
            <p className="text-center mb-8" style={{ color: "#6E6E6E" }}>
              If you're a student, you'll be able to{" "}
              <strong style={{ color: "#373737" }}>submit your answers</strong>,
              participate in live polls, and see how your responses compare with
              your classmates
            </p>

            <div className="mb-8">
              <label
                className="block font-semibold mb-3"
                style={{ color: "#373737" }}
              >
                Enter your Name
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Rahul Bajaj"
                className="w-full px-5 py-4 rounded-lg border-2 outline-none text-base"
                style={{
                  borderColor: "#E5E5E5",
                  color: "#373737",
                  backgroundColor: "#F2F2F2",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#7765DA")}
                onBlur={(e) => (e.target.style.borderColor = "#E5E5E5")}
              />
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleNameSubmit}
                className="px-12 py-3 rounded-full text-white font-medium text-base transition-all hover:opacity-90 hover:shadow-lg"
                style={{ backgroundColor: "#7765DA" }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Waiting for Poll View
  if (!poll) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-8"
        style={{ backgroundColor: "#F2F2F2" }}
      >
        <div className="mb-4">
          <svg
            className="animate-spin h-12 w-12"
            style={{ color: "#7765DA" }}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
        <h2 className="text-xl font-semibold" style={{ color: "#373737" }}>
          Wait for the teacher to ask questions...
        </h2>
        {renderChatUI()}
      </div>
    );
  }

  // 3. Question & Results View
  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ color: "#373737" }}>
            Question 1
          </h2>
          <div
            className="flex items-center gap-2 font-semibold"
            style={{ color: timeLeft < 10 ? "#EF4444" : "#6E6E6E" }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
          </div>
        </div>

        <div className="rounded-lg overflow-hidden shadow-lg mb-6">
          <div className="px-6 py-4" style={{ backgroundColor: "#373737" }}>
            <p className="text-white text-lg font-medium">{poll.question}</p>
          </div>

          <div className="p-6" style={{ backgroundColor: "white" }}>
            <div className="space-y-4">
              {poll.options.map((opt, i) => {
                const voteCount = results ? results[opt] || 0 : 0;
                const totalVotes = results
                  ? Object.values(results).reduce((a, b) => a + b, 0)
                  : 0;
                const percentage =
                  totalVotes > 0 ? (voteCount / totalVotes) * 100 : 0;

                const isCorrect =
                  poll.correctAnswer?.trim().toLowerCase() ===
                  opt.trim().toLowerCase();
                const isSelected =
                  selectedAnswer?.trim().toLowerCase() ===
                  opt.trim().toLowerCase();

                return (
                  <div
                    key={i}
                    onClick={() =>
                      !isSubmitted && !results && setSelectedAnswer(opt)
                    }
                    className={`relative rounded-lg overflow-hidden transition-all ${
                      !results && "cursor-pointer hover:shadow-md"
                    }`}
                    style={{
                      border:
                        selectedAnswer === opt
                          ? "3px solid #7765DA"
                          : "2px solid #E5E5E5",
                      backgroundColor:
                        selectedAnswer === opt ? "#F8F7FF" : "white",
                    }}
                  >
                    {results && (
                      <div
                        className="absolute inset-0 transition-all duration-500"
                        style={{
                          backgroundColor: "#7765DA",
                          width: `${percentage}%`,
                          opacity: 0.3,
                        }}
                      />
                    )}
                    <div className="relative px-5 py-4 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
                          style={{
                            backgroundColor: results ? "#7765DA" : "#6E6E6E",
                          }}
                        >
                          {i + 1}
                        </div>
                        <span
                          className="font-medium"
                          style={{ color: "#373737" }}
                        >
                          {opt}
                        </span>
                        {results && isCorrect && (
                          <span className="ml-2 text-green-600 font-bold">
                            ✓ Correct
                          </span>
                        )}
                        {results && isSelected && !isCorrect && (
                          <span className="ml-2 text-red-600 font-bold">
                            ✗ Your choice
                          </span>
                        )}
                      </div>

                      {results && (
                        <span
                          className="text-sm font-bold"
                          style={{ color: "#373737" }}
                        >
                          {Math.round(percentage)}%
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {!results && !isSubmitted && (
          <div className="flex justify-end">
            <button
              onClick={handleAnswerSubmit}
              className="px-12 py-3 rounded-full text-white font-medium transition-all hover:opacity-90 hover:shadow-lg"
              style={{ backgroundColor: "#7765DA" }}
            >
              Submit
            </button>
          </div>
        )}

        {!results && isSubmitted && (
          <div className="text-center py-8">
            <p className="text-xl font-semibold" style={{ color: "#7765DA" }}>
              Answer recorded! Waiting for other students or timer to end...
            </p>
          </div>
        )}

        {results && (
          <div className="text-center py-8">
            <p className="text-xl font-semibold" style={{ color: "#373737" }}>
              Wait for the teacher to ask a new question
            </p>
          </div>
        )}
      </div>

      {renderChatUI()}
    </div>
  );

  function renderChatUI() {
    return (
      <>
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="fixed bottom-8 right-8 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white text-2xl transition-all hover:scale-110"
          style={{ backgroundColor: "#7765DA" }}
        >
          💬
        </button>

        {chatOpen && (
          <div
            className="fixed bottom-28 right-8 w-96 rounded-lg overflow-hidden shadow-2xl"
            style={{ backgroundColor: "white" }}
          >
            <div className="flex border-b" style={{ borderColor: "#E5E5E5" }}>
              <button
                onClick={() => setActiveTab("chat")}
                className="flex-1 px-6 py-4 font-medium transition-all"
                style={{
                  color: activeTab === "chat" ? "#7765DA" : "#6E6E6E",
                  borderBottom:
                    activeTab === "chat"
                      ? "3px solid #7765DA"
                      : "3px solid transparent",
                  backgroundColor:
                    activeTab === "chat" ? "#FAFAFA" : "transparent",
                }}
              >
                Chat
              </button>
              <button
                onClick={() => setActiveTab("participants")}
                className="flex-1 px-6 py-4 font-medium transition-all"
                style={{
                  color: activeTab === "participants" ? "#7765DA" : "#6E6E6E",
                  borderBottom:
                    activeTab === "participants"
                      ? "3px solid #7765DA"
                      : "3px solid transparent",
                  backgroundColor:
                    activeTab === "participants" ? "#FAFAFA" : "transparent",
                }}
              >
                Participants
              </button>
            </div>

            <div className="flex flex-col" style={{ height: "400px" }}>
              {activeTab === "chat" ? (
                <>
                  <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                    {messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${
                          msg.name === studentName
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-xs ${
                            msg.name === studentName
                              ? "text-right"
                              : "text-left"
                          }`}
                        >
                          <p
                            className="text-xs font-semibold mb-1"
                            style={{ color: "#7765DA" }}
                          >
                            {msg.name}
                          </p>
                          <div
                            className="inline-block px-4 py-2 rounded-2xl text-sm"
                            style={{
                              backgroundColor:
                                msg.name === studentName
                                  ? "#7765DA"
                                  : "#373737",
                              color: "white",
                            }}
                          >
                            {msg.message}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    className="p-3 border-t"
                    style={{ borderColor: "#E5E5E5" }}
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                        placeholder="Type a message..."
                        className="flex-1 px-3 py-2 rounded-full border-2 outline-none text-sm"
                        style={{ borderColor: "#E5E5E5", color: "#373737" }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#7765DA")
                        }
                        onBlur={(e) => (e.target.style.borderColor = "#E5E5E5")}
                      />
                      <button
                        onClick={handleSendMessage}
                        className="px-5 py-2 rounded-full text-white font-medium transition-all hover:opacity-90 text-sm"
                        style={{ backgroundColor: "#7765DA" }}
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-4 overflow-y-auto">
                  <div className="mb-3">
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "#373737" }}
                    >
                      Name
                    </p>
                  </div>
                  <div className="space-y-2">
                    {Object.values(participants).map((name, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-lg"
                        style={{
                          backgroundColor: "white",
                          border: "1px solid #E5E5E5",
                        }}
                      >
                        <span
                          className="font-medium text-sm"
                          style={{ color: "#373737" }}
                        >
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </>
    );
  }
}
