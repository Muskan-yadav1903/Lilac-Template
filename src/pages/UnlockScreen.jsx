import { useState } from "react";
import { Lock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function UnlockScreen() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password === "lilac") {
      navigate("/home");
    } else {
      setError("Wrong password");
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f2ef] flex items-center justify-center">
      <div className="flex flex-col items-center gap-8">

        {/* Lock Icon */}
        <div className="w-20 h-20 rounded-full border border-gray-400 flex items-center justify-center">
          <Lock className="w-8 h-8 text-gray-500" />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit}>
          <div className="relative">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-80 h-14 border-2 border-gray-500 px-4 pr-14 bg-transparent outline-none"
            />

            <button
              type="submit"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </form>

        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    </div>
  );
}
