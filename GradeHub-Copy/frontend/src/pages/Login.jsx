import axios from "axios";
import { useState } from "react";

function Login() {

  const [collegeId, setCollegeId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          collegeId,
          password
        }
      );

      const { token, role } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      if (role === "admin") window.location.href = "/admin";
      if (role === "teacher") window.location.href = "/teacher";
      if (role === "student") window.location.href = "/student";

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">

      <div className="bg-white p-8 rounded-xl shadow-xl w-96">

        <h1 className="text-3xl font-bold text-center mb-6 text-gray-700">
          GradeHub Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="text"
            placeholder="College ID"
            className="w-full border p-2 rounded-md"
            value={collegeId}
            onChange={(e) => setCollegeId(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded-md"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;