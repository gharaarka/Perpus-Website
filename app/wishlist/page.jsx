"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Siswa");

  const handleSubmit = () => {
    if (!email || !password) {
      alert("Harap isi email dan password!");
      return;
    }

    alert(`Login berhasil sebagai ${role}!`);

    // Simpan role
    localStorage.setItem("role", role);

    // Redirect
    if (role === "Admin") window.location.href = "/admin-dashboard";
    if (role === "Siswa") window.location.href = "/our-books";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-6">
      <div className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mb-4">
          <label className="mr-3">
            <input
              type="radio"
              name="role"
              value="Siswa"
              checked={role === "Siswa"}
              onChange={(e) => setRole(e.target.value)}
            />{" "}
            Siswa
          </label>

          <label>
            <input
              type="radio"
              name="role"
              value="Admin"
              checked={role === "Admin"}
              onChange={(e) => setRole(e.target.value)}
            />{" "}
            Admin
          </label>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white p-2 w-full rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}
