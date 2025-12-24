import { useEffect, useState } from "react";
import { socket } from "../socket";
import { useNavigate } from "react-router-dom"; 

export default function Teacher() {
  const navigate = useNavigate(); 
  // --- UI State ---
  const [chatOpen, setChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");

  // --- Poll Creation State ---
  const [question, setQuestion] = useState("");
  const [timer, setTimer] = useState("60 seconds");
  const [liveCountdown, setLiveCountdown] = useState(0);
  const [options, setOptions] = useState([
    { id: 1, text: "", isCorrect: true },
    { id: 2, text: "", isCorrect: false },
  ]);

  const [currentPollData, setCurrentPollData] = useState(null);

  // --- Real-Time Data State ---
  const [participants, setParticipants] = useState({});
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [pollActive, setPollActive] = useState(false);
  const [results, setResults] = useState(null);

  const timerOptions = [
    "30 seconds",
    "60 seconds",
    "90 seconds",
    "120 seconds",
  ];

  // --- Socket Listeners ---
  useEffect(() => {

    socket.on("students_update", (studentsObj) => {
      setParticipants(studentsObj);
    });

    socket.on("chat_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("results_update", (currentResults) => {
      // Update results in real-time as students submit
      setResults(currentResults);
    });

    socket.on("poll_ended", (finalResults) => {
      setResults(finalResults);
      setPollActive(false);
      setLiveCountdown(0); // Reset live display
    });
    socket.on("timer", (time) => {
      setLiveCountdown(time);

    });

    return () => {
      socket.off("students_update");
      socket.off("chat_message");
      socket.off("results_update");
      socket.off("poll_ended");
      socket.off("timer");
    };
  }, []);

  // --- Action Handlers ---
  const addOption = () => {
    setOptions([...options, { id: Date.now(), text: "", isCorrect: false }]);
  };

  const updateOption = (id, text) => {
    setOptions(options.map((opt) => (opt.id === id ? { ...opt, text } : opt)));
  };

  const toggleCorrect = (id, value) => {
    setOptions(
      options.map((opt) => (opt.id === id ? { ...opt, isCorrect: value } : opt))
    );
  };

  const removeOption = (id) => {
    if (options.length > 2) {
      setOptions(options.filter((opt) => opt.id !== id));
    }
  };

  const handleAskQuestion = () => {
    if (!question.trim()) {
      alert("Please enter a question");
      return;
    }
    if (options.some((opt) => !opt.text.trim())) {
      alert("Please fill all options");
      return;
    }

    const timeInSeconds = parseInt(timer.split(" ")[0]);

    const pollData = {
      question: question,
      options: options.map((opt) => opt.text),
      correctAnswer: options.find((opt) => opt.isCorrect)?.text,
      duration: timeInSeconds,
    };

    setCurrentPollData(pollData);
    socket.emit("create_poll", pollData);

    setPollActive(true);
    setResults(null);

    setQuestion("");
    setOptions([
      { id: 1, text: "", isCorrect: true },
      { id: 2, text: "", isCorrect: false },
    ]);
  };

  const handleEndPoll = () => {
    socket.emit("end_poll");
    setPollActive(false);
    alert("Poll ended!");
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    const msgData = { name: "Teacher", message: message };
    socket.emit("chat_message", msgData);
    setMessage("");
  };

  const handleKickStudent = (studentId, studentName) => {
    if (confirm(`Are you sure you want to kick ${studentName}?`)) {
      socket.emit("kick_student", studentId);
      alert(`${studentName} has been removed from the session`);
    }
  };

  return (
    <div className="min-h-screen p-4" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header Badge */}
        <div className="mb-8 flex items-center justify-between">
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
          <button
            onClick={() => navigate("/history")}
            className="px-6 py-2 rounded-full font-semibold border-2 transition-all hover:bg-[#7765DA] hover:text-white"
            style={{ borderColor: "#7765DA", color: "#7765DA" }}
          >
            📜 View History
          </button>
        </div>

        {/* Poll Active Status */}
        {pollActive && (
          <div
            className="mb-6 p-4 rounded-lg flex items-center justify-between"
            style={{ backgroundColor: "#E8F5E9", border: "2px solid #4CAF50" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ backgroundColor: "#4CAF50" }}
              ></div>
              <span className="font-semibold" style={{ color: "#2E7D32" }}>
                Poll Active - ⏱ 00:
                {liveCountdown < 10 ? `0${liveCountdown}` : liveCountdown}
              </span>
            </div>
            <button
              onClick={handleEndPoll}
              className="px-6 py-2 rounded-full text-white font-medium bg-[#EF4444]"
            >
              End Poll
            </button>
          </div>
        )}

        {/* Main Content */}
        <div className="flex gap-6 items-start">
          {/* LEFT: Main Form */}
          <div
            className="flex-[3] rounded-lg p-8 shadow-lg"
            style={{ backgroundColor: "white" }}
          >
            {/* Title */}
            <h1
              className="text-3xl font-bold mb-2"
              style={{ color: "#373737" }}
            >
              Let's Get Started
            </h1>
            <p className="mb-8" style={{ color: "#6E6E6E" }}>
              you'll have the ability to create and manage polls, ask questions,
              and monitor your students' responses in real-time.
            </p>

            {/* Question Input */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="font-semibold" style={{ color: "#373737" }}>
                  Enter your question
                </label>
                <div className="relative">
                  <select
                    value={timer}
                    onChange={(e) => setTimer(e.target.value)}
                    className="px-4 py-2 rounded-lg border-2 outline-none appearance-none pr-10 cursor-pointer font-medium"
                    style={{
                      borderColor: "#E5E5E5",
                      color: "#373737",
                      backgroundColor: "#F2F2F2",
                    }}
                  >
                    {timerOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <div
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    style={{ color: "#7765DA" }}
                  >
                    ▼
                  </div>
                </div>
              </div>

              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Enter your question here..."
                className="w-full px-4 py-3 rounded-lg border-2 outline-none resize-none"
                style={{
                  borderColor: "#E5E5E5",
                  color: "#373737",
                  backgroundColor: "#F2F2F2",
                  minHeight: "120px",
                }}
                maxLength={100}
              />
              <div
                className="text-right text-sm mt-1"
                style={{ color: "#6E6E6E" }}
              >
                {question.length}/100
              </div>
            </div>

            {/* Options */}
            <div className="mb-6 space-y-3">
              {options.map((option, index) => (
                <div key={option.id} className="flex items-center gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold"
                    style={{ backgroundColor: "#7765DA" }}
                  >
                    {index + 1}
                  </div>

                  <input
                    type="text"
                    value={option.text}
                    onChange={(e) => updateOption(option.id, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="flex-1 px-4 py-3 rounded-lg border-2 outline-none"
                    style={{
                      borderColor: "#E5E5E5",
                      color: "#373737",
                      backgroundColor: "#F2F2F2",
                    }}
                  />

                  <div className="flex items-center gap-2 w-28">
                    <input
                      type="radio"
                      name={`correct-${option.id}`}
                      checked={option.isCorrect === true}
                      onChange={() => toggleCorrect(option.id, true)}
                      style={{ accentColor: "#7765DA" }}
                    />
                    <span>Yes</span>
                    <input
                      type="radio"
                      name={`correct-${option.id}`}
                      checked={option.isCorrect === false}
                      onChange={() => toggleCorrect(option.id, false)}
                      style={{ accentColor: "#7765DA" }}
                    />
                    <span>No</span>
                  </div>

                  {options.length > 2 && (
                    <button
                      onClick={() => removeOption(option.id)}
                      className="text-red-500 text-xl"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}

              <button
                onClick={addOption}
                className="mt-2 px-6 py-2 rounded-lg border-2 font-medium"
                style={{ borderColor: "#7765DA", color: "#7765DA" }}
              >
                + Add More option
              </button>
            </div>

            {/* Ask Button */}
            <div
              className="flex justify-end pt-6 border-t"
              style={{ borderColor: "#E5E5E5" }}
            >
              <button
                onClick={handleAskQuestion}
                className="px-10 py-3 rounded-full text-white font-medium"
                style={{ backgroundColor: "#7765DA" }}
                disabled={pollActive}
              >
                {pollActive ? "Poll Active..." : "Ask Question"}
              </button>
            </div>
          </div>

          {/* RIGHT: Live Results Side Panel */}
          {/* Floating Live Results Panel */}
          {results && (
            <div
              className="fixed top-24 right-12 w-64 rounded-lg p-4 shadow-xl z-40"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-sm font-bold mb-3"
                style={{ color: "#373737" }}
              >
                Live Results
              </h2>

              <div className="space-y-3">
                {Object.entries(results).map(([option, count]) => {
                  const total =
                    Object.values(results).reduce((a, b) => a + b, 0) || 1;
                  const percent = Math.round((count / total) * 100);

                  return (
                    <div key={option}>
                      <div className="flex justify-between text-xs mb-1">
                        <span style={{ color: "#373737" }}>{option}</span>
                        <span style={{ color: "#6E6E6E" }}>{percent}%</span>
                      </div>
                      <div
                        className="w-full h-1.5 rounded-full overflow-hidden"
                        style={{ backgroundColor: "#F2F2F2" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${percent}%`,
                            backgroundColor: "#7765DA",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {!pollActive && (
                <button
                  onClick={() => setResults(null)}
                  className="mt-4 w-full px-4 py-2 rounded-full text-white text-sm font-medium"
                  style={{ backgroundColor: "#7765DA" }}
                >
                  Ask New Question
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Floating Chat Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-8 right-6 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white text-2xl transition-all hover:scale-110 z-50"
        style={{ backgroundColor: "#7765DA" }}
      >
        💬
      </button>

      {/* Chat Popup (Only for Teacher - with both tabs) */}
      {chatOpen && (
        <div
          className="fixed bottom-28 right-8 w-96 rounded-lg overflow-hidden shadow-2xl z-50"
          style={{ backgroundColor: "white" }}
        >
          {/* Tabs - Teacher has both Chat and Participants */}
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

          {/* Chat Content */}
          {activeTab === "chat" && (
            <div className="flex flex-col" style={{ height: "400px" }}>
              <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.name === "Teacher" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs ${
                        msg.name === "Teacher" ? "text-right" : "text-left"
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
                            msg.name === "Teacher" ? "#7765DA" : "#373737",
                          color: "white",
                        }}
                      >
                        {msg.message}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t" style={{ borderColor: "#E5E5E5" }}>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 rounded-full border-2 outline-none text-sm"
                    style={{ borderColor: "#E5E5E5", color: "#373737" }}
                    onFocus={(e) => (e.target.style.borderColor = "#7765DA")}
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
            </div>
          )}

          {/* Participants Content */}
          {activeTab === "participants" && (
            <div
              className="p-4 space-y-2 overflow-y-auto"
              style={{ height: "400px" }}
            >
              {Object.entries(participants).length === 0 ? (
                <p className="text-center text-sm" style={{ color: "#6E6E6E" }}>
                  No students have joined yet
                </p>
              ) : (
                Object.entries(participants).map(([id, name]) => (
                  <div
                    key={id}
                    className="flex items-center justify-between p-3 rounded-lg"
                    style={{ backgroundColor: "#F2F2F2" }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                        style={{ backgroundColor: "#7765DA" }}
                      >
                        {name.charAt(0).toUpperCase()}
                      </div>
                      <span
                        className="font-medium"
                        style={{ color: "#373737" }}
                      >
                        {name}
                      </span>
                    </div>
                    <button
                      className="px-4 py-1 rounded-full text-sm font-medium transition-all hover:opacity-80"
                      style={{ backgroundColor: "#FF4444", color: "white" }}
                      onClick={() => handleKickStudent(id, name)}
                    >
                      Kick
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
