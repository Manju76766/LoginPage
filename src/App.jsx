import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Chrome } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function ExactAnimatedLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isError, setIsError] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // 1. Entrance Animations (The "Pop Up" from the video)
  const containerVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", damping: 15, stiffness: 100, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 200 },
    visible: { y: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  // 2. Interaction Animations
  const characterLogic = {
    idle: { y: [0, -5, 0], transition: { duration: 3, repeat: Infinity } },
    typing: { y: [0, -10, 0], transition: { duration: 0.3, repeat: Infinity } },
    error: { x: [-10, 10, -10, 10, 0], transition: { duration: 0.4 } }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsError(true);
    setTimeout(() => setIsError(false), 600);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex items-center justify-center p-4 font-sans text-[#1A1A1A]">
      {!hasStarted ? (
        <button 
          onClick={() => setHasStarted(true)}
          className="bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-110 transition-transform"
        >
          View Animation Demo
        </button>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-white rounded-[40px] shadow-2xl flex flex-col md:flex-row w-full max-w-5xl overflow-hidden min-h-[600px]"
        >
          {/* LEFT SIDE: THE CHARACTERS */}
          <div className="w-full md:w-1/2 bg-[#E2E8F0] relative flex items-end justify-center p-12 overflow-hidden">
            
            <div className="relative flex items-end space-x-[-10px] mb-10">
              
              {/* Green Furry Guy (Peeking/Idle) */}
              <motion.div 
                variants={itemVariants}
                animate={isError ? characterLogic.error : characterLogic.idle}
                className="w-24 h-24 bg-[#A3E4D7] rounded-3xl -rotate-12 relative z-10 flex items-center justify-center shadow-lg"
              >
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-black rounded-full" />
                  <div className="w-3 h-3 bg-black rounded-full" />
                </div>
              </motion.div>

              {/* Pink Tall Guy (Reacts to Email) */}
              <motion.div 
                variants={itemVariants}
                animate={isError ? characterLogic.error : (email.length > 0 ? characterLogic.typing : characterLogic.idle)}
                className="w-48 h-72 bg-[#F8B4D9] rounded-t-full relative z-0 flex flex-col items-center pt-12"
              >
                <div className="flex space-x-6">
                  {/* Eyes following the "typing" */}
                  <motion.div 
                    animate={{ x: email.length % 4 }} 
                    className="w-5 h-5 bg-black rounded-full border-2 border-white/20" 
                  />
                  <motion.div 
                    animate={{ x: email.length % 4 }} 
                    className="w-5 h-5 bg-black rounded-full border-2 border-white/20" 
                  />
                </div>
                {/* Mouth peeking out */}
                <motion.div 
                  animate={{ height: email.length > 0 ? 12 : 0 }}
                  className="mt-4 w-8 bg-black/20 rounded-full transition-all"
                />
              </motion.div>

              {/* Blue Round Guy (Reacts to Password) */}
              <motion.div 
                variants={itemVariants}
                animate={isError ? characterLogic.error : (password.length > 0 ? characterLogic.typing : characterLogic.idle)}
                className="w-36 h-36 bg-[#4A90E2] rounded-full relative z-20 border-[8px] border-[#E2E8F0] flex items-center justify-center shadow-xl"
              >
                <motion.div 
                  animate={{ 
                    scaleY: password.length > 0 ? 0.2 : 1, // Squint
                    scaleX: password.length > 0 ? 1.3 : 1 
                  }}
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center overflow-hidden"
                >
                  <motion.div 
                    animate={{ y: password.length > 0 ? 0 : 5 }}
                    className="w-8 h-8 bg-black rounded-full" 
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Background shapes from video */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute top-10 left-10 w-20 h-20 border-[6px] border-white/30 rounded-full"
            />
          </div>

          {/* RIGHT SIDE: THE FORM */}
          <div className="w-full md:w-1/2 p-12 flex flex-col justify-center">
            <header className="mb-10">
              <div className="w-12 h-12 bg-black rounded-2xl mb-6 flex items-center justify-center">
                 <div className="w-6 h-3 border-t-4 border-white rounded-t-full" />
              </div>
              <h1 className="text-4xl font-bold mb-2">Welcome back!</h1>
              <p className="text-gray-400 font-medium">Please enter your details</p>
            </header>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-black outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={cn(
                      "w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-black outline-none transition-all",
                      isError && "border-red-500 bg-red-50"
                    )}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm font-bold">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 accent-black" />
                  <span>Remember me</span>
                </label>
                <button type="button" className="hover:underline">Forgot password?</button>
              </div>

              <button 
                type="submit"
                className="w-full bg-black text-white py-4 rounded-2xl font-bold text-lg hover:shadow-lg active:scale-95 transition-all"
              >
                Log In
              </button>

              <button type="button" className="w-full py-4 border-2 border-gray-100 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-50 transition-all">
                <Chrome size={20} />
                <span>Log in with Google</span>
              </button>
            </form>

            <p className="mt-8 text-center text-gray-400 font-bold text-sm">
              Don't have an account? <button className="text-black hover:underline">Sign Up</button>
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}