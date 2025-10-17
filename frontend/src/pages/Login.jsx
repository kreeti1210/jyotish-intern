import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  function handleSubmit(e)
  {
    e.preventDefault();
    if(username==="testuser" && password==="Test123")
    {
      setError("");
      console.log("%cSuccess!", "color: green; font-weight: bold;");
      navigate("/list");
    }
    else
    {
      setError("Incorrect Credentials");
    }
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center-safe">
      <div className="flex flex-col gap-4 mb-15 bg-amber-700 px-20 py-4  border-zinc-300 rounded-2xl">
        <h1 className="text-6xl text-center px-3 "> Jyot🪔</h1>
        <p className="text-zinc-300 font-light">
          A React.js assignment offered by Jotish.in
        </p>
      </div>

      <div className="w-full max-w-md bg-zinc-950/60 rounded-xl shadow p-6">
        <h1 className="text-2xl  mb-4 text-center">Login🪔</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm ml-1 mb-1 text-amber-500">
              Username
            </label>
            <input
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onSelect={(e) => setError("")}
              placeholder="testuser"
            />
          </div>
          <div>
            <label className="block text-sm ml-1 mb-1 text-amber-500">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
              value={password}
              onSelect={(e) => setError("")}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Test123"
            />
          </div>
          {error && <p className="text-sm text-amber-600">{error}</p>}
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full rounded-md bg-amber-700 text-white py-2 hover:bg-amber-600"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
