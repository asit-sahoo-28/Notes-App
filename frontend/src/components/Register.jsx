import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import { motion } from "framer-motion"

const Register = ({ setUser }) => {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post("/api/users/register", {
        username,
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
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-black via-gray-900 to-black px-4">
      {/* Neon circular wrapper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative flex justify-center items-center w-96 h-96 max-w-full rounded-full 
                   bg-gray-900/80 shadow-[0_0_30px_rgba(0,255,255,0.8)] backdrop-blur-lg"
      >
        {/* Neon outer ring effect */}
        <div className="absolute inset-0 rounded-full border-4 border-cyan-400 animate-pulse shadow-[0_0_60px_15px_rgba(0,255,255,0.6)]"></div>

        {/* Form inside circular card */}
        <div className="z-10 w-72">
          <h2 className="text-2xl font-bold text-center text-cyan-400 mb-6 tracking-wider">
            Create Account
          </h2>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 mb-4 text-center text-sm"
            >
              {error}
            </motion.p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.input
              whileFocus={{ scale: 1.05 }}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full px-4 py-2 rounded-lg bg-black/70 border-2 border-cyan-400 
                         text-white placeholder-gray-400 focus:outline-none 
                         focus:ring-2 focus:ring-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.6)]"
              required
            />

            <motion.input
              whileFocus={{ scale: 1.05 }}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-2 rounded-lg bg-black/70 border-2 border-cyan-400 
                         text-white placeholder-gray-400 focus:outline-none 
                         focus:ring-2 focus:ring-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.6)]"
              required
            />

            <motion.input
              whileFocus={{ scale: 1.05 }}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-2 rounded-lg bg-black/70 border-2 border-cyan-400 
                         text-white placeholder-gray-400 focus:outline-none 
                         focus:ring-2 focus:ring-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.6)]"
              required
            />

            <motion.button
              whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(0,255,255,0.9)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-2 rounded-lg bg-cyan-500 text-black font-bold uppercase tracking-wide
                         hover:bg-cyan-400 transition shadow-[0_0_20px_rgba(0,255,255,0.8)]"
            >
              Register
            </motion.button>
          </form>

          <p className="mt-4 text-center text-gray-300 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-cyan-400 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Register
