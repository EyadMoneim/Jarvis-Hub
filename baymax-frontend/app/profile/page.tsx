"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Camera, User, FileText, Save, ArrowLeft, Shield, Briefcase, Zap, 
  CheckCircle2, Loader2, Triangle, Hexagon, Star, Cpu
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function EditProfile() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    role: "",
  });

  // لوحة ألوان آيرون مان المعتمدة
  const colors = {
    classicRose: "#AA0505", // الأحمر الأساسي
    sanguine: "#6A0C0B",    // الأحمر الغامق للعمق
    rustyGold: "#B97D10",   // الذهب المعتق للحدود
    orangeJuice: "#FBCA03", // الأصفر المشرق للتنبيهات
    waterfall: "#67C7EB"    // الأزرق لمفاعل القوس
  };

  useEffect(() => {
    const userId = localStorage.getItem("user_id");
    if (!userId) {
      router.push("/");
      return;
    }
    
    fetch(`https://eyadmoneim-jarvis-hub.hf.space/users/${userId}/profile`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch profile");
        return res.json();
      })
      .then(data => {
        setFormData({
          name: data.user.name || "",
          bio: data.user.bio || "",
          role: data.user.role || "CHIEF ENGINEER",
        });
        setIsLoadingProfile(false);
      })
      .catch(err => {
        console.error(err);
        setError("Unable to synchronize with the neural link, Sir.");
        setIsLoadingProfile(false);
      });
  }, [router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSaveSuccess(false);
    
    const userId = localStorage.getItem("user_id");
    if (!userId) {
      setError("SESSION EXPIRED! REBOOT REQUIRED, SIR.");
      setLoading(false);
      router.push("/");
      return;
    }
    
    try {
      const res = await fetch(`https://eyadmoneim-jarvis-hub.hf.space/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (res.ok) {
        localStorage.setItem("user_name", formData.name);
        setSaveSuccess(true);
        setTimeout(() => {
          router.push(`/profile/${userId}`);
        }, 1200);
      } else {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "SYSTEM OVERRIDE FAILED");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to override system, Sir.");
    } finally {
      setLoading(false);
    }
  };

  // 🚀 شاشة التحميل بنمط مفاعل القوس
  if (isLoadingProfile) {
    return (
      <main className="min-h-screen bg-[#05050A] flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-32 h-32 border-8 rounded-3xl shadow-[0_0_50px_rgba(103,199,235,0.4)] z-10 flex items-center justify-center" style={{ borderColor: colors.rustyGold, borderTopColor: colors.waterfall }}>
            <Zap size={48} className="animate-pulse" style={{ color: colors.waterfall }} strokeWidth={3} />
        </motion.div>
        <p className="mt-8 font-black uppercase tracking-[0.5em] text-2xl z-10 bg-black px-6 py-2 border-4 rotate-2 shadow-hard-double" style={{ color: colors.waterfall, borderColor: colors.classicRose }}>
          Synchronizing Neural Matrix...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0D0D1A] text-white flex items-center justify-center p-4 md:p-8 relative overflow-x-hidden font-sans">
      
      {/* 🧩 1. Background Layers */}
      <div className="fixed inset-0 z-0 opacity-15 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1.5px, transparent 1.5px)`, backgroundSize: '24px 24px' }} />
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${colors.waterfall} 10px, ${colors.waterfall} 20px)` }} />
      
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter uppercase italic">
        OVERRIDE
      </div>

      {/* ⚡ Decorative Elements */}
      <motion.div animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="fixed top-32 left-10 opacity-30 z-0" style={{ color: colors.orangeJuice }}><Star size={80} strokeWidth={3}/></motion.div>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="fixed bottom-10 right-10 opacity-20 z-0" style={{ color: colors.waterfall }}><Hexagon size={150} strokeWidth={3}/></motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 1 }}
        className="w-full max-w-5xl relative z-20 mt-10"
      >
        {/* ── Top Navigation Sticker ── */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="p-3 border-4 border-black text-black font-black hover:scale-110 transition-transform shadow-[4px_4px_0px_#000] -rotate-2 hover:rotate-0"
            style={{ backgroundColor: colors.waterfall }}
          >
            <ArrowLeft size={24} strokeWidth={3} />
          </button>
          <div className="border-4 border-black px-6 py-2 shadow-[6px_6px_0px_#000] rotate-1" style={{ backgroundColor: colors.classicRose }}>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-widest text-white text-shadow-double">
              Calibration Protocol
            </h1>
          </div>
        </div>

        {/* ── Main Card (Stark Tech) ── */}
        <div className="bg-black/60 border-8 rounded-[3rem] p-8 md:p-12 shadow-hard-triple relative backdrop-blur-xl" style={{ borderColor: colors.classicRose, boxShadow: `12px 12px 0px ${colors.sanguine}, 24px 24px 0px ${colors.rustyGold}` }}>
          
          <form onSubmit={handleUpdate}>
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              
              {/* ── Left Column: Identity Token ── */}
              <div className="lg:w-72 flex flex-col items-center gap-6">
                <div className="relative group">
                  <div className="w-40 h-40 md:w-56 md:h-56 bg-black border-8 border-black rounded-[2rem] flex items-center justify-center shadow-hard-double -rotate-3 group-hover:rotate-0 transition-transform overflow-hidden" style={{ borderColor: colors.waterfall }}>
                    <img src="/logo.svg" alt="SIR" className="w-32 h-32 object-contain" />
                  </div>
                  
                  <button
                    type="button"
                    className="absolute -bottom-4 -right-4 p-4 rounded-xl border-4 border-black shadow-[4px_4px_0px_#000] hover:scale-110 active:scale-95 transition-all animate-wiggle"
                    style={{ backgroundColor: colors.orangeJuice }}
                  >
                    <Camera size={24} className="text-black" strokeWidth={3} />
                  </button>
                </div>

                <div className="bg-white/5 border-4 border-dashed w-full p-4 text-center mt-4 rotate-2" style={{ borderColor: colors.rustyGold }}>
                  <p className="text-[10px] font-black uppercase tracking-widest mb-2" style={{ color: colors.waterfall }}>Stark Sys Status</p>
                  <div className="flex items-center justify-center gap-2 text-white font-bold">
                    <Zap size={16} className="animate-pulse" style={{ color: colors.orangeJuice }} />
                    OVERRIDE ACTIVE
                  </div>
                </div>
              </div>

              {/* ── Right Column: Form Fields ── */}
              <div className="flex-1 space-y-10">
                
                {/* Name (Gold Theme) */}
                <div className="relative -rotate-1">
                  <label className="absolute -top-4 left-6 text-white px-4 py-1 font-black uppercase text-xs border-4 border-black z-30 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.rustyGold }}>
                    Current Designation
                  </label>
                  <div className="relative">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2" style={{ color: colors.rustyGold }} size={28} strokeWidth={3} />
                    <input
                      type="text" required value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-black border-4 text-white py-5 pl-16 pr-6 rounded-2xl text-xl font-bold focus:outline-none transition-all shadow-[6px_6px_0px_#000]"
                      style={{ borderColor: colors.rustyGold }}
                    />
                  </div>
                </div>

                {/* Role (Classic Red Theme) */}
                <div className="relative rotate-1">
                  <label className="absolute -top-4 right-6 text-white px-4 py-1 font-black uppercase text-xs border-4 border-black z-30 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.classicRose }}>
                    Assigned Function
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-6 top-1/2 -translate-y-1/2" style={{ color: colors.classicRose }} size={28} strokeWidth={3} />
                    <input
                      type="text" required value={formData.role}
                      onChange={e => setFormData({ ...formData, role: e.target.value })}
                      className="w-full bg-black border-4 text-white py-5 pl-16 pr-6 rounded-2xl text-xl font-bold focus:outline-none transition-all shadow-[6px_6px_0px_#000]"
                      style={{ borderColor: colors.classicRose }}
                    />
                  </div>
                </div>

                {/* Bio (Arc Blue Theme) */}
                <div className="relative -rotate-1">
                  <label className="absolute -top-4 left-6 text-black px-4 py-1 font-black uppercase text-xs border-4 border-black z-30 shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.waterfall }}>
                    Neural Log / Bio
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-6 top-6" style={{ color: colors.waterfall }} size={28} strokeWidth={3} />
                    <textarea
                      rows={4} value={formData.bio}
                      onChange={e => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full bg-black border-4 text-white py-6 pl-16 pr-6 rounded-2xl text-xl font-bold focus:outline-none transition-all shadow-[6px_6px_0px_#000] resize-none"
                      style={{ borderColor: colors.waterfall }}
                    />
                  </div>
                </div>

                {/* System Messages */}
                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-4 border-black text-black font-black uppercase p-4 rounded-xl text-center shadow-[4px_4px_0px_#000] rotate-1" style={{ backgroundColor: colors.orangeJuice }}>
                      <Shield className="inline mr-2" size={20} strokeWidth={3} /> {error}
                    </motion.div>
                  )}
                  {saveSuccess && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-4 border-black text-black font-black uppercase p-4 rounded-xl text-center shadow-[4px_4px_0px_#000] -rotate-1" style={{ backgroundColor: colors.waterfall }}>
                      <CheckCircle2 className="inline mr-2" size={20} strokeWidth={3} /> Override Successful, Sir! Rebooting...
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Action Buttons */}
                <div className="flex flex-col md:flex-row gap-6 pt-4">
                  <button
                    type="button" onClick={() => router.back()}
                    className="md:flex-1 py-4 bg-transparent border-4 border-dashed border-white/20 text-white font-black text-xl uppercase tracking-widest hover:border-white transition-all rounded-2xl"
                  >
                    Abort Override
                  </button>
                  <button
                    type="submit" disabled={loading}
                    className="md:flex-[2] py-4 border-4 border-black text-black font-black text-xl uppercase tracking-widest flex items-center justify-center gap-3 rounded-2xl transition-all disabled:opacity-50 group overflow-hidden relative"
                    style={{ backgroundColor: colors.orangeJuice, boxShadow: `8px 8px 0px ${colors.classicRose}, 16px 16px 0px ${colors.waterfall}` }}
                  >
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                    {loading ? (
                      <><Loader2 size={24} className="animate-spin" /> Syncing...</>
                    ) : (
                      <><Cpu size={24} strokeWidth={3} /> Confirm Override</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </main>
  );
}