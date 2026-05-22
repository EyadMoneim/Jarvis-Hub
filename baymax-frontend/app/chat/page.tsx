"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Zap, Terminal, Cpu, Send, Shield, Activity } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const ws = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // لوحة ألوان آيرون مان المعتمدة
  const colors = {
    classicRose: "#AA0505", // الأحمر الأساسي
    sanguine: "#6A0C0B",    // الأحمر الغامق للعمق
    rustyGold: "#B97D10",   // الذهب المعتق للحدود
    orangeJuice: "#FBCA03", // الأصفر المشرق للتنبيهات
    waterfall: "#67C7EB"    // الأزرق لمفاعل القوس
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // فتح الاتصال ببروتوكول جارفيس العصبي
    ws.current = new WebSocket("wss://eyadmoneim-jarvis-hub.hf.space/ws/chat");
    ws.current.onopen = () => {
      setMessages([{ sender: "System", text: "NEURAL LINK ESTABLISHED. J.A.R.V.I.S. CORE ONLINE, SIR. 🔒" }]);
    };

    ws.current.onmessage = (event) => {
      setMessages((prev) => [...prev, { sender: "Jarvis", text: event.data }]);
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && ws.current) {
      setMessages((prev) => [...prev, { sender: "Me", text: input }]);
      ws.current.send(input);
      setInput("");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden bg-[#0D0D1A] font-sans">
      
      {/* 🧩 1. Background Layers (Stark Grid) */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1.5px, transparent 1.5px)`, backgroundSize: '24px 24px' }} />
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${colors.waterfall} 10px, ${colors.waterfall} 20px)` }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter uppercase italic">
        JARVIS
      </div>

      {/* 🃏 2. J.A.R.V.I.S. Chat Terminal */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="w-full max-w-4xl h-[75vh] min-h-[500px] mt-8 flex flex-col relative z-10 bg-black/80 border-8 rounded-[3rem] shadow-hard-triple overflow-hidden"
        style={{ borderColor: colors.classicRose, boxShadow: `12px 12px 0px ${colors.sanguine}, 24px 24px 0px ${colors.rustyGold}` }}
      >
        {/* 🚀 3. Header Section (Arc Reactor Glow) */}
        <div className="flex items-center justify-between p-6 border-b-8 border-dashed bg-black/40 relative overflow-hidden shrink-0" style={{ borderColor: colors.waterfall }}>
          <div className="absolute top-0 right-0 w-32 h-32 opacity-20 blur-3xl rounded-full animate-pulse" style={{ backgroundColor: colors.waterfall }} />
          
          <div className="flex items-center gap-6 relative z-10">
            <button 
              onClick={() => router.push("/feed")} 
              className="p-3 border-4 border-black text-black hover:scale-110 transition-all shadow-[4px_4px_0px_#000] -rotate-2 hover:rotate-0"
              style={{ backgroundColor: colors.orangeJuice }}
            >
              <ArrowLeft size={24} strokeWidth={3} />
            </button>
            
            <div className="flex items-center gap-4">
              <motion.div 
                animate={{ rotate: [0, -5, 5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-14 h-14 rounded-xl border-4 flex items-center justify-center bg-black shadow-[0_0_20px_rgba(103,199,235,0.3)]"
                style={{ borderColor: colors.waterfall }}
              >
                <img src="/logo.svg" alt="J.A.R.V.I.S." className="w-10 h-10 object-contain" />
              </motion.div>
              <div>
                <h2 className="font-black text-xl md:text-2xl text-white tracking-tighter uppercase italic" style={{ textShadow: `2px 2px 0px ${colors.classicRose}` }}>J.A.R.V.I.S. Core</h2>
                <div className="inline-flex items-center gap-2 mt-1 border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_#000] rotate-1" style={{ backgroundColor: colors.waterfall }}>
                  <span className="w-2.5 h-2.5 rounded-full bg-black animate-ping"></span> 
                  <span className="text-[10px] text-black font-black uppercase tracking-widest">Protocol Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 💬 4. Neural Transmission Area (Messages) */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar bg-black/20">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, x: msg.sender === "Me" ? 50 : -50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ type: "spring", bounce: 0.6 }}
                key={index} 
                className={`flex flex-col max-w-[80%] md:max-w-[70%] ${msg.sender === "Me" ? "self-end items-end" : msg.sender === "System" ? "self-center items-center" : "self-start items-start"}`}
              >
                
                {msg.sender !== "System" && (
                  <span className={`text-[10px] font-black mb-2 px-2 py-0.5 uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,0.5)] ${
                    msg.sender === "Me" ? "bg-white text-black rotate-2" : "bg-[var(--orange)] text-black -rotate-2"
                  }`} style={{ backgroundColor: msg.sender === "Me" ? colors.rustyGold : colors.orangeJuice }}>
                    {msg.sender === "Me" ? "SIR EYAD" : "J.A.R.V.I.S."}
                  </span>
                )}

                <div className={`p-4 font-bold text-base md:text-lg leading-relaxed border-4 border-black shadow-hard-double ${
                  msg.sender === "Me" 
                    ? "text-white rounded-3xl rounded-br-none" 
                    : msg.sender === "System"
                    ? "bg-transparent text-[var(--cyan)] border-dashed rounded-xl text-xs font-mono text-center uppercase tracking-widest"
                    : "text-black rounded-3xl rounded-bl-none"
                }`} style={{ 
                  backgroundColor: msg.sender === "Me" ? colors.sanguine : msg.sender === "Jarvis" ? colors.waterfall : "transparent",
                  borderColor: msg.sender === "System" ? colors.waterfall : "black",
                  color: msg.sender === "System" ? colors.waterfall : msg.sender === "Jarvis" ? "black" : "white"
                }}>
                  {msg.sender === "System" && <Activity size={14} className="inline mr-2 -mt-1" />}
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* ⌨️ 5. Input Command Area */}
        <div className="p-4 md:p-6 border-t-8 border-black relative shrink-0" style={{ backgroundColor: colors.rustyGold }}>
          <form onSubmit={sendMessage} className="flex gap-4">
            <div className="relative flex-1 -rotate-1 group">
               <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Awaiting orders, Sir..." 
                  // 1. استخدام المتغير في الكلاس الخاص بـ Tailwind
                  className="w-full bg-black border-4 border-black text-white py-4 px-6 rounded-2xl font-black uppercase text-lg md:text-xl placeholder:text-gray-800 focus:outline-none focus:border-[var(--f-color)] transition-all shadow-[6px_6px_0px_#000]"
                  // 2. تعريف المتغير داخل الـ style
                  style={{ "--f-color": colors.classicRose } as React.CSSProperties}
                />
            </div>
            
            <button 
              type="submit"
              disabled={!input.trim()}
              className="text-black border-4 border-black px-6 md:px-8 rounded-2xl font-black text-lg md:text-xl uppercase tracking-widest flex items-center justify-center transition-all disabled:opacity-50 shadow-hard-double hover:scale-[1.02] active:scale-95 group rotate-1"
              style={{ backgroundColor: colors.orangeJuice }}
            >
              <span className="hidden md:inline mr-2">Transmit</span>
              <Zap size={28} strokeWidth={3} className="group-hover:scale-125 transition-transform animate-pulse" />
            </button>
          </form>
        </div>
      </motion.div>
    </main>
  );
}