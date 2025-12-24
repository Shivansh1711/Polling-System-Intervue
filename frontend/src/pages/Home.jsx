import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate(`/${role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#F2F2F2' }}>
      <div className="w-full max-w-4xl">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-medium" style={{ backgroundColor: '#7765DA' }}>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Intervue Poll
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-4" style={{ color: '#373737' }}>
          Welcome to the <span className="font-bold">Live Polling System</span>
        </h1>

        {/* Subtitle */}
        <p className="text-center text-base mb-12" style={{ color: '#6E6E6E' }}>
          Please select the role that best describes you to begin using the live polling system
        </p>

        {/* Role Cards */}
        <div className="flex gap-6 mb-10 justify-center">
          {/* Student Card */}
          <div
            onClick={() => setRole("student")}
            className="p-8 rounded-xl cursor-pointer transition-all hover:shadow-lg w-80"
            style={{
              backgroundColor: 'white',
              border: role === "student" ? '3px solid #7765DA' : '2px solid #E5E5E5'
            }}
          >
            <h3 className="text-xl font-semibold mb-3" style={{ color: '#373737' }}>
              I'm a Student
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#6E6E6E' }}>
              Participate in live polls and submit your responses in real-time during class sessions
            </p>
          </div>

          {/* Teacher Card */}
          <div
            onClick={() => setRole("teacher")}
            className="p-8 rounded-xl cursor-pointer transition-all hover:shadow-lg w-80"
            style={{
              backgroundColor: 'white',
              border: role === "teacher" ? '3px solid #7765DA' : '2px solid #E5E5E5'
            }}
          >
            <h3 className="text-xl font-semibold mb-3" style={{ color: '#373737' }}>
              I'm a Teacher
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#6E6E6E' }}>
              Create polls and view live results in real-time.
            </p>
          </div>
        </div>

        {/* Continue Button */}
        <div className="flex justify-center">
          <button
            onClick={handleContinue}
            className="px-16 py-3.5 rounded-full text-white font-medium text-base transition-all hover:opacity-90 hover:shadow-lg"
            style={{ backgroundColor: '#7765DA' }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}