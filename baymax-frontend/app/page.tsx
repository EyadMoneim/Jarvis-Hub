"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, ArrowRight, Zap, Shield, Cpu, Activity } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // لوحة ألوان آيرون مان المعتمدة
  const colors = {
    classicRose: "#AA0505", // الأحمر الأساسي
    sanguine: "#6A0C0B",    // الأحمر الغامق
    rustyGold: "#B97D10",   // الذهب المعتق
    orangeJuice: "#FBCA03", // الأصفر المشرق
    waterfall: "#67C7EB"    // الأزرق (مفاعل القوس)
  };

  const floatingCubes = [
    { top: "12%", left: "7%", size: "w-24 h-24", color: colors.classicRose, delay: 0 },
    { top: "18%", right: "12%", size: "w-36 h-36", color: colors.rustyGold, delay: 1.2 },
    { bottom: "10%", left: "18%", size: "w-28 h-28", color: colors.waterfall, delay: 2.5 },
    { bottom: "30%", right: "8%", size: "w-20 h-20", color: colors.orangeJuice, delay: 1.8 },
    { top: "55%", left: "10%", size: "w-14 h-14", color: colors.sanguine, delay: 0.8 },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://eyadmoneim-jarvis-hub.hf.space/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error("ACCESS DENIED, SIR. Invalid Credentials.");
      }

      const data = await res.json();
      localStorage.setItem("jarvis_token", data.access_token);
      localStorage.setItem("user_name", data.name);
      localStorage.setItem("user_id", data.user_id); 
      
      router.push("/feed"); 
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-[#0D0D1A] font-sans">
      
      {/* 🧩 1. Layered Background Patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1.5px, transparent 1.5px)`, backgroundSize: '24px 24px' }} />
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${colors.waterfall} 10px, ${colors.waterfall} 20px)` }} />

      {/* 🧊 2. Stark Industries Neural Cubes */}
      {floatingCubes.map((cube, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.1, 0.4, 0.1],
            y: [0, -50, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.15, 1]
          }}
          transition={{ duration: 10 + i, repeat: Infinity, delay: cube.delay }}
          className={`absolute ${cube.size} border-4 border-white/5 z-0 hidden lg:block`}
          style={{ 
            top: cube.top, left: cube.left, right: cube.right, bottom: cube.bottom,
            boxShadow: `inset 0 0 30px ${cube.color}44, 0 0 50px ${cube.color}22`
          }}
        />
      ))}

      {/* 🔠 3. Massive Background Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-black text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter uppercase italic">
        STARK
      </div>

      {/* 🃏 4. J.A.R.V.I.S. Login Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 1 }}
        transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
        className="w-full max-w-md bg-black/60 border-8 p-8 md:p-12 rounded-[3rem] backdrop-blur-xl relative z-20"
        style={{ borderColor: colors.classicRose, boxShadow: `12px 12px 0px ${colors.sanguine}, 24px 24px 0px ${colors.rustyGold}` }}
      >
        
        {/* 🛡️ J.A.R.V.I.S. Logo Interface */}
<div className="text-center mb-12 flex flex-col items-center">
  <motion.div 
    animate={{ 
      rotate: [0, 5, -5, 0], // حركة اهتزاز خفيفة بدل الدوران الكامل
      boxShadow: ["0 0 20px #67C7EB44", "0 0 50px #67C7EB88", "0 0 20px #67C7EB44"] 
    }} 
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    className="w-28 h-28 rounded-full border-4 overflow-hidden bg-black flex items-center justify-center mb-6 relative group"
    style={{ borderColor: colors.waterfall }}
  >
    {/* 📸 شعار مستر إياد */}
    <img 
      src="/logo.svg" 
      alt="Stark Industries Logo" 
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
    />
    
    {/* طبقة نيون خفيفة فوق الصورة لإعطائها طابع تقني */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#67C7EB22] to-transparent pointer-events-none" />
  </motion.div>
  
  <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter uppercase italic" style={{ textShadow: `4px 4px 0px ${colors.classicRose}, 8px 8px 0px ${colors.waterfall}` }}>
    J.A.R.V.I.S. <span style={{ color: colors.orangeJuice }}>HUB</span>
  </h1>
  <div className="border-4 border-black px-4 py-1.5 rotate-2 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.orangeJuice }}>
    <p className="text-[10px] text-black font-black uppercase tracking-[0.4em]">Stark Identity Verified</p>
  </div>
</div>

        {/* System Error Message */}
        {error && (
          <motion.div 
            initial={{ x: 10 }} animate={{ x: 0 }}
            className="border-4 border-black text-black font-black uppercase p-3 rounded-xl mb-8 text-center text-xs shadow-[4px_4px_0px_#FFFFFF] flex items-center justify-center gap-2"
            style={{ backgroundColor: colors.orangeJuice }}
          >
            <Activity size={18} /> {error}
          </motion.div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-10">
          
          {/* Email Input */}
          <div className="relative flex flex-col -rotate-1 group">
            <label className="absolute -top-3 left-6 text-white px-3 py-0.5 font-black uppercase tracking-widest text-[9px] border-2 border-black z-10 shadow-[2px_2px_0px_#000] rotate-2" style={{ backgroundColor: colors.classicRose }}>
              Identity Protocol 🌐
            </label>
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: colors.waterfall }} size={24} strokeWidth={3} />
              <input 
                type="email" required
                placeholder="SIR_EYAD@STARK.OS" 
                className="w-full bg-black/40 border-4 text-white py-4 pl-14 pr-4 rounded-full text-lg font-bold placeholder:text-white/20 focus:outline-none transition-all"
                style={{ borderColor: colors.classicRose }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="relative flex flex-col rotate-1 group">
            <label className="absolute -top-3 right-6 text-black px-3 py-0.5 font-black uppercase tracking-widest text-[9px] border-2 border-black z-10 shadow-[2px_2px_0px_#000] -rotate-2" style={{ backgroundColor: colors.orangeJuice }}>
              Override Key 🔑
            </label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: colors.rustyGold }} size={24} strokeWidth={3} />
              <input 
                type="password" required
                placeholder="••••••••" 
                className="w-full bg-black/40 border-4 text-white py-4 pl-14 pr-4 rounded-full text-lg font-bold placeholder:text-white/20 focus:outline-none transition-all"
                style={{ borderColor: colors.rustyGold }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-5 rounded-full text-white border-4 border-black font-black text-xl uppercase tracking-widest flex items-center justify-center gap-3 transition-all disabled:opacity-50 group relative overflow-hidden"
            style={{ backgroundColor: colors.classicRose, boxShadow: `8px 8px 0px ${colors.waterfall}, 16px 16px 0px ${colors.rustyGold}` }}
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            {loading ? "Decrypting..." : "Initialize Link"}
            {!loading && <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" strokeWidth={3} />}
          </button>
        </form>

        {/* Footer Navigation */}
        <div className="text-center mt-12 border-t-4 border-dotted border-white/10 pt-6">
          <p className="text-white/40 font-bold uppercase text-[10px] tracking-widest">
            New Identity? <br className="md:hidden" />
            <a href="/register" className="inline-block mt-2 text-black border-2 border-black px-4 py-1.5 hover:text-white transition-colors rotate-1 hover:-rotate-2 shadow-[3px_3px_0px_#000]" style={{ backgroundColor: colors.orangeJuice }}>
              Request Enrollment
            </a>
          </p>
        </div>
      </motion.div>

      {/* 🚀 Stark Industries Ambient Details */}
      <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-24 right-[15%] text-white/10 z-0 hidden md:block"><Shield size={120} /></motion.div>
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute bottom-24 left-[12%] text-white/5 z-0 hidden md:block"><Zap size={150} /></motion.div>

    </main>
  );
}