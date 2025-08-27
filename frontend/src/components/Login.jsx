import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import { motion } from "framer-motion"

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post("/api/users/login", {
        email,
        password,
      })
      localStorage.setItem("token", data.token)
      setUser(data)
      navigate("/")
    } catch (error) {
      setError(error.response?.data?.message || "Server Error")
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-900 via-black to-blue-900 px-4">
      {/* Neon Circular Glow */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-md p-10 rounded-full bg-black/60 shadow-[0_0_30px_rgba(0,255,255,0.7)]"
      >
        {/* Outer Neon Circle */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 blur-2xl opacity-50 animate-pulse"></div>

        {/* Inner Card */}
        <div className="relative bg-black/80 p-8 rounded-3xl shadow-lg text-white">
          <h2 className="text-3xl font-bold mb-6 text-center neon-text">
            Login
          </h2>
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 mb-4 text-center"
            >
              {error}
            </motion.p>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div whileFocus={{ scale: 1.05 }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg bg-black/60 text-white border border-cyan-400 focus:ring-2 focus:ring-cyan-300 outline-none transition"
                required
              />
            </motion.div>

            <motion.div whileFocus={{ scale: 1.05 }}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg bg-black/60 text-white border border-purple-400 focus:ring-2 focus:ring-purple-300 outline-none transition"
                required
              />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px #0ff" }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold shadow-[0_0_20px_rgba(0,255,255,0.7)] hover:shadow-[0_0_30px_rgba(255,0,255,0.8)] transition"
            >
              Login
            </motion.button>
          </form>

          <p className="mt-6 text-center text-gray-300">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-cyan-400 hover:underline font-medium"
            >
              Register
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Login

