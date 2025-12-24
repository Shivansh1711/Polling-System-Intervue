import { useState } from "react";

export default function LivePollingStudent() {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { user: "User 1", text: "Hey There, how can I help?", isMe: false },
    { user: "User 2", text: "Nothing bro, just chill!!", isMe: true }
  ]);

  const question = "Which planet is known as the Red Planet?";
  const answers = [
    { id: "A", text: "Mars", votes: 75 },
    { id: "B", text: "Venus", votes: 45 },
    { id: "C", text: "Jupiter", votes: 30 },
    { id: "D", text: "Saturn", votes: 50 }
  ];

  const maxVotes = Math.max(...answers.map(a => a.votes));

  const handleSendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, { user: "User 2", text: message, isMe: true }]);
    setMessage("");
  };

  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#F2F2F2' }}>
      <div className="max-w-6xl mx-auto flex gap-6">
        {/* Left Side - Question */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#373737' }}>
            Question
          </h2>

          <div className="rounded-lg overflow-hidden shadow-lg">
            {/* Question Header */}
            <div className="px-6 py-4" style={{ backgroundColor: '#373737' }}>
              <p className="text-white text-lg font-medium">{question}</p>
            </div>

            {/* Answer Options */}
            <div className="p-6" style={{ backgroundColor: 'white' }}>
              <div className="space-y-4">
                {answers.map((answer) => (
                  <div
                    key={answer.id}
                    onClick={() => setSelectedAnswer(answer.id)}
                    className="relative cursor-pointer rounded-lg overflow-hidden transition-all hover:shadow-md"
                    style={{
                      border: selectedAnswer === answer.id ? '3px solid #7765DA' : '2px solid #E5E5E5'
                    }}
                  >
                    {/* Progress Bar Background */}
                    <div
                      className="absolute inset-0 transition-all"
                      style={{
                        backgroundColor: '#7765DA',
                        width: `${(answer.votes / maxVotes) * 100}%`,
                        opacity: 0.3
                      }}
                    />

                    {/* Answer Content */}
                    <div className="relative px-5 py-4 flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
                        style={{ backgroundColor: '#7765DA' }}
                      >
                        {answer.id}
                      </div>
                      <span className="font-medium" style={{ color: '#373737' }}>
                        {answer.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Ask New Question Button */}
              <div className="mt-8 flex justify-center">
                <button
                  className="px-8 py-3 rounded-full text-white font-medium transition-all hover:opacity-90 hover:shadow-lg"
                  style={{ backgroundColor: '#7765DA' }}
                >
                  + Ask a new question
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Chat */}
        <div className="w-96">
          <div className="rounded-lg overflow-hidden shadow-lg" style={{ backgroundColor: 'white' }}>
            {/* Tabs */}
            <div className="flex border-b" style={{ borderColor: '#E5E5E5' }}>
              <button
                onClick={() => setActiveTab("chat")}
                className="flex-1 px-6 py-4 font-medium transition-all"
                style={{
                  color: activeTab === "chat" ? '#7765DA' : '#6E6E6E',
                  borderBottom: activeTab === "chat" ? '3px solid #7765DA' : '3px solid transparent'
                }}
              >
                Chat
              </button>
              <button
                onClick={() => setActiveTab("participants")}
                className="flex-1 px-6 py-4 font-medium transition-all"
                style={{
                  color: activeTab === "participants" ? '#7765DA' : '#6E6E6E',
                  borderBottom: activeTab === "participants" ? '3px solid #7765DA' : '3px solid transparent'
                }}
              >
                Participants
              </button>
            </div>

            {/* Chat Content */}
            {activeTab === "chat" && (
              <div className="flex flex-col" style={{ height: '500px' }}>
                {/* Messages */}
                <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs ${msg.isMe ? 'text-right' : 'text-left'}`}>
                        <p
                          className="text-xs font-semibold mb-1"
                          style={{ color: '#7765DA' }}
                        >
                          {msg.user}
                        </p>
                        <div
                          className="inline-block px-4 py-2 rounded-2xl"
                          style={{
                            backgroundColor: msg.isMe ? '#7765DA' : '#373737',
                            color: 'white'
                          }}
                        >
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t" style={{ borderColor: '#E5E5E5' }}>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 rounded-full border-2 outline-none focus:border-opacity-50"
                      style={{
                        borderColor: '#E5E5E5',
                        color: '#373737'
                      }}
                    />
                    <button
                      onClick={handleSendMessage}
                      className="px-6 py-2 rounded-full text-white font-medium transition-all hover:opacity-90"
                      style={{ backgroundColor: '#7765DA' }}
                    >
                      Send
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Participants Content */}
            {activeTab === "participants" && (
              <div className="p-6" style={{ height: '500px' }}>
                <p style={{ color: '#6E6E6E' }}>Participants list will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white text-2xl transition-all hover:scale-110"
        style={{ backgroundColor: '#7765DA' }}
      >
        💬
      </button>
    </div>
  );
}