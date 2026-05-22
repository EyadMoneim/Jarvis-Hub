"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, Bell, Heart, MessageCircle, Cpu, Zap, 
  Trash2, ShieldAlert, Activity, CheckCheck, Clock,
  Hexagon
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function NotificationsPage() {
  const router = useRouter();
  const [notifs, setNotifs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const myId = typeof window !== "undefined" ? localStorage.getItem("user_id") : null;

  // لوحة ألوان آيرون مان المعتمدة
  const colors = {
    classicRose: "#AA0505", // الأحمر الأساسي
    sanguine: "#6A0C0B",    // الأحمر الغامق
    rustyGold: "#B97D10",   // الذهب المعتق
    orangeJuice: "#FBCA03", // الأصفر المشرق
    waterfall: "#67C7EB"    // الأزرق لمفاعل القوس
  };

  useEffect(() => {
    if (!myId) {
        router.push("/");
        return;
    }
    fetchNotifications();
  }, [myId]);

  const fetchNotifications = async () => {
    try {
      // استدعاء بروتوكول جلب الإشعارات من الباك إند
      const res = await fetch(`https://eyadmoneim-jarvis-hub.hf.space/notifications/${myId}`);
      if (res.ok) {
        const data = await res.json();
        setNotifs(data.notifications);
        
        // بمجرد الدخول، يتم تحديث حالة الإشعارات كمقروءة
        if (data.unread_count > 0) {
            await fetch(`https://eyadmoneim-jarvis-hub.hf.space/notifications/read-all/${myId}`, { method: "PUT" });
        }
      }
    } catch (err) {
      console.error("System Link Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0D0D1A] text-white p-4 md:p-8 font-sans relative overflow-x-hidden">
      
      {/* 🧩 1. Background Layers (Stark Neural Grid) */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: `linear-gradient(${colors.waterfall} 0.5px, transparent 0.5px), linear-gradient(90deg, ${colors.waterfall} 0.5px, transparent 0.5px)`, backgroundSize: '100px 100px' }} />
      
      {/* 🔠 Massive Background Typography */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter uppercase italic">
        ALERTS
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* 🚀 2. Header Section (Command Interface) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => router.back()} 
              className="p-3 border-4 border-black text-black hover:scale-110 transition-all shadow-[4px_4px_0px_#000] -rotate-2 hover:rotate-0"
              style={{ backgroundColor: colors.waterfall }}
            >
              <ArrowLeft size={24} strokeWidth={3} />
            </button>
            <div>
              <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter" style={{ textShadow: `4px 4px 0px ${colors.classicRose}` }}>
                System <span style={{ color: colors.orangeJuice }}>Alerts</span>
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <Activity size={16} className="animate-pulse" style={{ color: colors.waterfall }} />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Neural Link v3.0 | Stark Industries</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-black/40 border-2 p-2 rounded-xl backdrop-blur-md" style={{ borderColor: colors.rustyGold }}>
             <CheckCheck size={20} style={{ color: colors.orangeJuice }} />
             <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">All protocols synchronized</span>
          </div>
        </div>

        {/* 📋 3. Notifications List */}
        <div className="space-y-6">
          {loading ? (
            /* Loading State */
            <div className="py-20 text-center">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-4 border-t-transparent rounded-full mx-auto mb-4" style={{ borderColor: colors.waterfall }} />
               <p className="font-black uppercase tracking-widest text-gray-500">Decrypting Inbound Signals...</p>
            </div>
          ) : notifs.length > 0 ? (
            <AnimatePresence>
              {notifs.map((n, i) => (
                <motion.div 
                  initial={{ x: -100, opacity: 0 }} 
                  animate={{ x: 0, opacity: 1 }} 
                  transition={{ delay: i * 0.05 }}
                  key={n.id} 
                  className={`p-6 bg-black/60 border-4 shadow-hard-double flex flex-col md:flex-row items-center gap-6 group hover:translate-x-2 transition-all cursor-pointer relative overflow-hidden`}
                  style={{ borderColor: n.is_read ? "rgba(255,255,255,0.1)" : colors.waterfall }}
                  onClick={() => n.post_id && router.push(`/profile/${myId}`)}
                >
                  {/* Glowing Indicator for unread */}
                  {!n.is_read && (
                    <div className="absolute top-0 left-0 w-2 h-full animate-pulse" style={{ backgroundColor: colors.waterfall }} />
                  )}

                  {/* Icon Box */}
                  <div className="w-16 h-16 rounded-2xl border-4 border-black flex items-center justify-center shadow-hard-double shrink-0 group-hover:rotate-6 transition-transform" 
                    style={{ backgroundColor: n.type === 'like' ? colors.classicRose : colors.orangeJuice }}>
                    {n.type === 'like' ? (
                      <Heart size={32} fill="white" className="animate-heartbeat" />
                    ) : (
                      <MessageCircle size={32} color="black" strokeWidth={3} />
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                      <span className="text-xl font-black uppercase tracking-tight" style={{ color: colors.waterfall }}>SIR {n.actor_name}</span>
                      <span className="text-gray-400 font-bold uppercase text-sm">{n.content}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
                      <Clock size={12} />
                      <p className="text-[10px] font-black uppercase tracking-widest">
                        {new Date(n.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Action Peek */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                    <div className="p-2 border-2 border-black rounded-lg" style={{ backgroundColor: colors.rustyGold }}>
                        <Zap size={20} color="black" strokeWidth={3} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            /* 💀 4. Empty State (No Signals) */
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="bg-black/40 border-8 border-dashed p-20 text-center rounded-[3rem]"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              <div className="w-24 h-24 mx-auto mb-8 border-4 border-black flex items-center justify-center shadow-hard-double animate-float" style={{ backgroundColor: colors.classicRose }}>
                <ShieldAlert size={48} className="text-white" strokeWidth={3} />
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">No Incoming Signals</h2>
              <p className="text-gray-500 font-bold uppercase tracking-widest">The neural network is quiet, Sir. No interactions detected.</p>
            </motion.div>
          )}
        </div>

        {/* 📈 5. Footer Stats */}
        <div className="mt-12 pt-8 border-t-4 border-dotted border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 rounded-full animate-ping" style={{ backgroundColor: colors.orangeJuice }} />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Security Level: Alpha-1</span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">Property of Stark Industries © 2026</p>
        </div>
      </div>

      {/* Ambient Decorative Shapes */}
      <div className="fixed top-1/4 -right-20 opacity-10 animate-spin-slow" style={{ color: colors.rustyGold }}><Hexagon size={300} strokeWidth={1} /></div>
      <div className="fixed -bottom-20 -left-20 opacity-10 animate-pulse" style={{ color: colors.waterfall }}><Cpu size={250} strokeWidth={1} /></div>

    </main>
  );
}