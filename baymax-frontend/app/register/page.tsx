"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, User, Shield, ArrowRight, Zap, Triangle, Hexagon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "Researcher" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // لوحة ألوان آيرون مان المعتمدة
   const colors = {
    classicRose: "#FBCA03", //#AA0505
    sanguine: "#B97D10",    //#6A0C0B
    rustyGold: "#6A0C0B",   //#B97D10
    orangeJuice: "#AA0505", //#FBCA03
    waterfall: "#67C7EB"    //#67C7EB
  };

  const floatingCubes = [
    { top: "15%", left: "8%", size: "w-24 h-24", color: colors.classicRose, delay: 0.5 },
    { top: "10%", right: "12%", size: "w-16 h-16", color: colors.waterfall, delay: 1.5 },
    { bottom: "20%", left: "10%", size: "w-20 h-20", color: colors.rustyGold, delay: 1 },
    { bottom: "10%", right: "15%", size: "w-32 h-32", color: colors.orangeJuice, delay: 0 },
    { top: "50%", right: "8%", size: "w-12 h-12", color: colors.sanguine, delay: 2 },
  ];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://eyadmoneim-jarvis-hub.hf.space/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Enrollment Failed, Sir.");
      }

      router.push("/"); 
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

      {/* 🧊 2. 3D Floating Cubes (Stark Tech) */}
      {floatingCubes.map((cube, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.1, 0.4, 0.1],
            y: [0, -40, 0],
            rotate: [0, -90, -180, -360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8 + i, repeat: Infinity, delay: cube.delay }}
          className={`absolute ${cube.size} border-4 border-white/10 z-0 hidden md:block`}
          style={{ 
            top: cube.top, left: cube.left, right: cube.right, bottom: cube.bottom,
            boxShadow: `inset 0 0 20px ${cube.color}, 0 0 30px ${cube.color}44`
          }}
        />
      ))}

      {/* 🔠 3. Massive Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[22vw] font-black text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter uppercase italic">
        ARMOR
      </div>

      {/* 🃏 4. Register Card (The Iron Suit Theme with logo.svg) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md bg-black/60 border-8 p-8 md:p-10 rounded-[2.5rem] backdrop-blur-md relative z-20 mt-8 mb-8"
        style={{ borderColor: colors.classicRose, boxShadow: `12px 12px 0px ${colors.sanguine}, 24px 24px 0px ${colors.rustyGold}` }}
      >
        {/* Header Section with SVG Logo */}
        <div className="flex flex-col items-center mb-8">
          <motion.div 
            animate={{ 
              rotate: [0, -5, 5, 0],
              boxShadow: [`0 0 20px ${colors.waterfall}44`, `0 0 40px ${colors.waterfall}88`, `0 0 20px ${colors.waterfall}44`] 
            }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 rounded-full border-4 flex items-center justify-center mb-6 overflow-hidden bg-black"
            style={{ borderColor: colors.waterfall }}
          >
            {/* استدعاء اللوجو الـ SVG من مجلد public */}
            <img src="/logo.svg" alt="J.A.R.V.I.S. Logo" className="w-full h-full object-contain p-2" />
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic text-center" style={{ textShadow: `4px 4px 0px ${colors.classicRose}, 8px 8px 0px ${colors.waterfall}` }}>
            NEW <span style={{ color: colors.orangeJuice }}>ENTRY</span>
          </h1>
          <div className="mt-4 border-4 border-black px-4 py-1.5 -rotate-2 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.orangeJuice }}>
            <p className="text-[10px] text-black font-black uppercase tracking-[0.3em]">Protocol Enrollment Active</p>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-4 border-black text-black font-black uppercase p-3 rounded-xl mb-6 text-center text-sm shadow-[4px_4px_0px_#FFFFFF]" style={{ backgroundColor: colors.orangeJuice }}>
            {error}
          </motion.div>
        )}

        <form onSubmit={handleRegister} className="space-y-7">
          
          {/* Name Input (Stark Gold Theme) */}
          <div className="group relative -rotate-1">
            <label className="absolute -top-3 left-5 text-white px-3 py-1 font-black uppercase text-[10px] border-4 border-black z-30 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.rustyGold }}>
              Full Designation
            </label>
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: colors.rustyGold }} size={24} strokeWidth={3} />
              <input 
                type="text" required placeholder="SIR EYAD MONEIM" 
                className="w-full bg-black/80 border-4 text-white py-4 pl-14 pr-5 rounded-full text-lg font-bold placeholder:text-white/20 focus:outline-none transition-all"
                style={{ borderColor: colors.rustyGold }}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>

          {/* Email Input (Classic Red Theme) */}
          <div className="group relative rotate-1">
            <label className="absolute -top-3 right-5 text-white px-3 py-1 font-black uppercase text-[10px] border-4 border-black z-30 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.classicRose }}>
              Stark Email Link
            </label>
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: colors.classicRose }} size={24} strokeWidth={3} />
              <input 
                type="email" required placeholder="SIR_EYAD@STARK.OS" 
                className="w-full bg-black/80 border-4 text-white py-4 pl-14 pr-5 rounded-full text-lg font-bold placeholder:text-white/20 focus:outline-none transition-all"
                style={{ borderColor: colors.classicRose }}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          {/* Password Input (Arc Blue Theme) */}
          <div className="group relative -rotate-1">
            <label className="absolute -top-3 left-5 text-black px-3 py-1 font-black uppercase text-[10px] border-4 border-black z-30 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.waterfall }}>
              Assigned Key
            </label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: colors.waterfall }} size={24} strokeWidth={3} />
              <input 
                type="password" required placeholder="••••••••" 
                className="w-full bg-black/80 border-4 text-white py-4 pl-14 pr-5 rounded-full text-lg font-bold placeholder:text-white/20 focus:outline-none transition-all"
                style={{ borderColor: colors.waterfall }}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          {/* Submit Button (The Final Armor Piece) */}
          <button 
            type="submit" disabled={loading}
            className="w-full mt-2 py-5 rounded-full text-white border-4 border-white font-black text-xl uppercase tracking-widest flex items-center justify-center gap-3 transition-all group overflow-hidden relative"
            style={{ backgroundColor: colors.classicRose, boxShadow: `8px 8px 0px ${colors.waterfall}, 16px 16px 0px ${colors.orangeJuice}` }}
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            {loading ? "Synchronizing..." : "ARMOR UP"}
            <ArrowRight size={28} strokeWidth={3} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </form>

        <div className="mt-10 text-center border-t-4 border-dotted border-white/10 pt-6">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            Already Enrolled? <br className="md:hidden" />
            <a href="/" className="inline-block mt-2 text-black border-2 border-black px-4 py-1 hover:text-white transition-colors rotate-1 hover:-rotate-2 shadow-[2px_2px_0px_#000]" style={{ backgroundColor: colors.orangeJuice }}>
              Return to Terminal
            </a>
          </p>
        </div>
      </motion.div>

      {/* ⚡ Decorative Elements (Arc Reactor Vibe) */}
      <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-20 right-[20%] z-0" style={{ color: colors.waterfall, opacity: 0.2 }}><Zap size={80} /></motion.div>
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute bottom-20 left-[10%] z-0" style={{ color: colors.orangeJuice, opacity: 0.15 }}><Triangle size={120} /></motion.div>

    </main>
  );
}