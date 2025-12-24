import { useEffect, useState } from "react";
import { socket } from "../socket";
import { useNavigate } from "react-router-dom";

export default function PollHistory() {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Request history from the server
    socket.emit("get_poll_history");

    // 2. Listen for the history data
    socket.on("poll_history", (data) => {
      const sortedHistory = [...data].reverse();
      setHistory(sortedHistory);
    });

    return () => socket.off("poll_history");
  }, []);

  const handleBack = () => {
    navigate("/teacher");
  };

  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#F2F2F2' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-medium mb-6" style={{ backgroundColor: '#7765DA' }}>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Intervue Poll
          </div>
          
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#373737' }}>
            Poll History
          </h1>
          <p style={{ color: '#6E6E6E' }}>
            View all your past polls and their results
          </p>
        </div>

        {/* History List */}
        <div className="space-y-6 mb-8">
          {history.length === 0 ? (
            <div className="rounded-lg p-12 text-center shadow-lg" style={{ backgroundColor: 'white' }}>
              <svg className="w-16 h-16 mx-auto mb-4" style={{ color: '#6E6E6E' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-xl font-semibold mb-2" style={{ color: '#373737' }}>
                No polls yet
              </p>
              <p style={{ color: '#6E6E6E' }}>
                Create your first poll to see it here
              </p>
            </div>
          ) : (
            history.map((poll, idx) => {
              // total votes logic
              const total = Object.values(poll.results).reduce((a, b) => a + b, 0) || 0;
              const safeTotal = total || 1; // Prevent division by zero
              const timestamp = poll.time ? new Date(poll.time).toLocaleString() : '';

              return (
                <div key={idx} className="rounded-lg p-6 shadow-lg" style={{ backgroundColor: 'white' }}>
                  {/* Poll Header */}
                  <div className="mb-6 pb-4 border-b" style={{ borderColor: '#E5E5E5' }}>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold flex-1" style={{ color: '#373737' }}>
                        {poll.question}
                      </h3>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#E8F5E9', color: '#2E7D32' }}>
                        Completed
                      </span>
                    </div>
                    {timestamp && (
                      <p className="text-sm" style={{ color: '#6E6E6E' }}>
                        {timestamp}
                      </p>
                    )}
                    <p className="text-sm font-medium mt-2" style={{ color: '#7765DA' }}>
                      Total Responses: {total}
                    </p>
                  </div>

                  {/* Results List */}
                  <div className="space-y-4">
                    {Object.entries(poll.results).map(([opt, count], optIdx) => {
                      const percent = Math.round((count / safeTotal) * 100);
                      const isCorrect = poll.correctAnswer === opt;

                      return (
                        <div key={optIdx}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
                                style={{ backgroundColor: isCorrect ? '#4CAF50' : '#7765DA' }}
                              >
                                {optIdx + 1}
                              </div>
                              <span className="font-medium" style={{ color: '#373737' }}>
                                {opt} {isCorrect && <span className="text-green-600 ml-2">(Correct)</span>}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium" style={{ color: '#6E6E6E' }}>
                                {count} {count === 1 ? 'vote' : 'votes'}
                              </span>
                              <span className="text-lg font-bold" style={{ color: isCorrect ? '#4CAF50' : '#7765DA' }}>
                                {percent}%
                              </span>
                            </div>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="relative h-3 rounded-full overflow-hidden" style={{ backgroundColor: '#F2F2F2' }}>
                            <div
                              className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                              style={{
                                backgroundColor: isCorrect ? '#4CAF50' : '#7765DA',
                                width: `${percent}%`
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Back Button */}
        <div className="flex justify-center">
          <button
            onClick={handleBack}
            className="px-10 py-3 rounded-full text-white font-medium transition-all hover:opacity-90 hover:shadow-lg flex items-center gap-2"
            style={{ backgroundColor: '#7765DA' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}