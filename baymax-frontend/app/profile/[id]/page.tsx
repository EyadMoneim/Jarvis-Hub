"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Edit3, Calendar, Heart, MessageCircle, Zap, LayoutGrid, Skull, Star, Hexagon, LogOut, Cpu, Edit, Trash2, X, Save as SaveIcon } from "lucide-react";

export default function UserProfile() {
  const { id } = useParams();
  const router = useRouter();
  const [profileData, setProfileProfileData] = useState<any>(null);
  const myId = typeof window !== "undefined" ? localStorage.getItem("user_id") : null;

  // 🛡️ حالات التعديل الجديدة
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const colors = {
    classicRose: "#AA0505",
    sanguine: "#6A0C0B",
    rustyGold: "#B97D10",
    orangeJuice: "#FBCA03",
    waterfall: "#67C7EB"
  };

  useEffect(() => {
    fetch(`https://eyadmoneim-jarvis-hub.hf.space/users/${id}/profile`)
      .then(res => res.json())
      .then(data => setProfileProfileData(data));
  }, [id]);

  const handleLogout = () => {
    localStorage.removeItem("jarvis_token");
    localStorage.removeItem("user_name");
    localStorage.removeItem("user_id");
    router.push("/"); 
  };

  // 🛡️ دالة مسح البوست
  const handleDeletePost = async (postId: string) => {
    if (!confirm("Are you sure you want to permanently purge this blueprint, Sir?")) return;
    try {
      const res = await fetch(`https://eyadmoneim-jarvis-hub.hf.space/posts/${postId}?author_id=${myId}`, { method: "DELETE" });
      if (res.ok) {
        setProfileProfileData((prev: any) => ({
          ...prev,
          posts: prev.posts.filter((p: any) => p.id !== postId)
        }));
      } else {
        alert("Protocol Error: Purge Failed. Unauthorized.");
      }
    } catch (err) { console.error(err); }
  };

  // 🛡️ دالة حفظ التعديل
  const handleUpdatePost = async (postId: string) => {
    try {
      const res = await fetch(`https://eyadmoneim-jarvis-hub.hf.space/posts/${postId}?author_id=${myId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editContent })
      });
      if (res.ok) {
        const updatedPost = await res.json();
        setProfileProfileData((prev: any) => ({
          ...prev,
          posts: prev.posts.map((p: any) => p.id === postId ? updatedPost : p)
        }));
        setEditingPostId(null);
      } else {
        alert("Protocol Error: Calibration Failed. Unauthorized.");
      }
    } catch (err) { console.error(err); }
  };

  if (!profileData) return (
    <div className="min-h-screen bg-[#05050A] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />
      <motion.div animate={{ rotate: 360, scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-24 h-24 border-8 rounded-full shadow-[0_0_50px_rgba(103,199,235,0.4)] z-10" style={{ borderColor: colors.sanguine, borderTopColor: colors.waterfall }} />
      <p className="mt-8 font-black uppercase tracking-[0.5em] animate-pulse z-10 text-xl" style={{ color: colors.orangeJuice, textShadow: `2px 2px 0px ${colors.classicRose}` }}>Extracting Identity...</p>
    </div>
  );

  const { user, posts } = profileData;

  return (
    <main className="min-h-screen relative overflow-x-hidden font-sans pb-24 bg-[#0D0D1A] text-white">
      <div className="fixed inset-0 z-0 opacity-15 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1.5px, transparent 1.5px)`, backgroundSize: '24px 24px' }} />
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${colors.waterfall} 10px, ${colors.waterfall} 20px)` }} />
      <div className="fixed top-[20%] left-1/2 -translate-x-1/2 text-[25vw] font-black text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter uppercase italic">Identity</div>
      <motion.div animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="fixed top-20 right-10 opacity-30 z-0" style={{ color: colors.waterfall }}><Star size={80} strokeWidth={3}/></motion.div>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="fixed bottom-20 left-10 opacity-20 z-0" style={{ color: colors.orangeJuice }}><Hexagon size={120} strokeWidth={3}/></motion.div>

      <div className="max-w-5xl mx-auto px-4 pt-8 relative z-30 flex justify-between items-center">
        <button onClick={() => router.back()} className="flex items-center gap-2 border-4 border-black px-4 py-2 font-black uppercase tracking-widest transition-all shadow-[4px_4px_0px_#000] -rotate-2 hover:rotate-0" style={{ backgroundColor: colors.orangeJuice, color: 'black' }}><ArrowLeft size={20} strokeWidth={3} /> Return</button>
        <div className="flex items-center gap-4">
          <button onClick={() => router.push("/feed")} className="flex items-center gap-2 bg-black border-4 px-4 py-2 font-black uppercase tracking-widest transition-all shadow-hard-double rotate-2 hover:rotate-0" style={{ borderColor: colors.waterfall, color: colors.waterfall }}><LayoutGrid size={20} strokeWidth={3} /> Main Feed</button>
          {id === myId && (<button onClick={handleLogout} className="flex items-center gap-2 border-4 border-black px-4 py-2 font-black uppercase tracking-widest transition-all shadow-[4px_4px_0px_#000] -rotate-2 hover:rotate-0" style={{ backgroundColor: colors.classicRose, color: 'white' }}><LogOut size={20} strokeWidth={3} /> Logout</button>)}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-20 relative z-30">
        <motion.div initial={{ y: 50, opacity: 0, rotate: -2 }} animate={{ y: 0, opacity: 1, rotate: 1 }} className="bg-black/60 border-8 rounded-[3rem] p-8 md:p-12 backdrop-blur-xl relative mb-20 shadow-hard-triple" style={{ borderColor: colors.classicRose, boxShadow: `12px 12px 0px ${colors.sanguine}, 24px 24px 0px ${colors.rustyGold}` }}>
          <div className="absolute -top-16 left-8 md:left-12 flex items-end gap-4">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-black border-8 border-black rounded-3xl flex items-center justify-center -rotate-6 group hover:rotate-0 transition-transform overflow-hidden" style={{ borderColor: colors.waterfall, boxShadow: `8px 8px 0px ${colors.orangeJuice}` }}>
               <img src="/logo.svg" alt="SIR" className="w-24 h-24 object-contain" />
            </div>
            <div className="border-4 border-black px-4 py-2 rotate-3 shadow-[4px_4px_0px_#000] mb-4 hidden md:block" style={{ backgroundColor: colors.orangeJuice }}><span className="text-black font-black uppercase tracking-[0.3em] text-sm">{user.role || "CHIEF ENGINEER"}</span></div>
          </div>
          <div className="mt-20 md:mt-8 md:ml-48">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div>
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase break-words" style={{ textShadow: `4px 4px 0px ${colors.classicRose}, 8px 8px 0px ${colors.waterfall}` }}>SIR {user.name}</h1>
                <div className="flex items-center gap-2 mt-4 bg-white/5 w-fit px-3 py-1 border-2 border-white/10"><Calendar size={16} style={{ color: colors.waterfall }} /><span className="font-mono text-sm font-bold text-gray-400 uppercase">Protocol Initiated {new Date(user.created_at).getFullYear()}</span></div>
              </div>
              {id === myId && (
                <button onClick={() => router.push("/profile")} className="flex items-center gap-2 text-white border-4 border-black px-6 py-3 font-black uppercase tracking-widest transition-all shadow-hard-double hover:shadow-hard-triple active:scale-95 animate-wiggle" style={{ backgroundColor: colors.sanguine }}><Edit3 size={20} strokeWidth={3} /> Override</button>
              )}
            </div>
            <div className="mt-8 bg-white/5 border-4 border-dashed p-6 relative group" style={{ borderColor: colors.rustyGold }}>
              <div className="absolute -top-3 left-4 text-black px-2 py-0.5 font-black uppercase text-[10px] border-2 border-black rotate-2 shadow-[2px_2px_0px_#FFF]" style={{ backgroundColor: colors.rustyGold }}>Neural Bio</div>
              <p className="text-white text-lg md:text-xl font-bold italic leading-relaxed">"{user.bio || "No biometric data recorded. Sir, please update your log."}"</p>
            </div>
          </div>
        </motion.div>

        <div className="mt-16">
          <div className="flex items-center gap-4 mb-10 border-b-8 border-dashed border-white/10 pb-4">
            <div className="p-2 border-4 border-black shadow-hard-double animate-pulse" style={{ backgroundColor: colors.orangeJuice }}><Cpu size={32} className="text-black" strokeWidth={3} /></div>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase" style={{ textShadow: `4px 4px 0px ${colors.classicRose}` }}>Neural Blueprints</h3>
          </div>

          {posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((p: any, index: number) => {
                const postColors = [colors.waterfall, colors.classicRose, colors.orangeJuice, colors.rustyGold];
                const cardColor = postColors[index % postColors.length];
                const rotateClass = index % 2 === 0 ? 'rotate-1' : '-rotate-1';

                return (
                  <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className={`bg-black border-4 p-6 shadow-hard-double relative ${rotateClass} hover:rotate-0 hover:scale-[1.02] transition-all group`} style={{ borderColor: cardColor }}>
                    
                    {/* 🛡️ Stark Security: زراير التحكم بتظهر فقط لصاحب الحساب وعند عمل Hover */}
                    {id === myId && (
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <button 
                          onClick={() => { setEditingPostId(p.id); setEditContent(p.content); }}
                          className="p-2 border-2 border-black rounded-lg hover:scale-110 transition-transform shadow-[2px_2px_0px_#000]"
                          style={{ backgroundColor: colors.waterfall, color: 'black' }}
                          title="Calibrate Blueprint"
                        >
                          <Edit size={16} strokeWidth={3} />
                        </button>
                        <button 
                          onClick={() => handleDeletePost(p.id)}
                          className="p-2 border-2 border-black rounded-lg hover:scale-110 transition-transform shadow-[2px_2px_0px_#000]"
                          style={{ backgroundColor: colors.classicRose, color: 'white' }}
                          title="Purge Data"
                        >
                          <Trash2 size={16} strokeWidth={3} />
                        </button>
                      </div>
                    )}

                    <div className="flex justify-between items-start mb-6">
                      <span className="bg-white text-black px-2 py-1 font-black text-xs uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_#000]">LOG: {new Date(p.created_at).toLocaleDateString()}</span>
                      <span className="text-xs font-black tracking-widest uppercase border-b-4 mr-16" style={{ borderColor: cardColor, color: cardColor }}>#{p.category || "GENERAL"}</span>
                    </div>
                    
                    {/* 📝 صندوق التعديل مقابل العرض العادي */}
                    {editingPostId === p.id ? (
                      <div className="mb-8">
                        <textarea 
                          value={editContent} 
                          onChange={e => setEditContent(e.target.value)}
                          className="w-full bg-white/5 border-4 p-4 text-white font-bold rounded-xl focus:outline-none transition-all"
                          style={{ borderColor: colors.rustyGold }}
                          rows={4}
                        />
                        <div className="flex gap-3 mt-4">
                          <button 
                            onClick={() => handleUpdatePost(p.id)}
                            className="flex items-center gap-2 px-4 py-2 border-2 border-black font-black uppercase text-xs tracking-widest shadow-[2px_2px_0px_#000] hover:translate-y-[-2px] transition-transform"
                            style={{ backgroundColor: colors.orangeJuice, color: 'black' }}
                          >
                            <SaveIcon size={16} strokeWidth={3} /> Save Override
                          </button>
                          <button 
                            onClick={() => setEditingPostId(null)}
                            className="flex items-center gap-2 px-4 py-2 border-2 border-black font-black uppercase text-xs tracking-widest shadow-[2px_2px_0px_#000] hover:translate-y-[-2px] transition-transform"
                            style={{ backgroundColor: colors.sanguine, color: 'white' }}
                          >
                            <X size={16} strokeWidth={3} /> Abort
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-white font-bold text-lg leading-relaxed mb-8 break-words pr-8">
                        {p.content}
                      </p>
                    )}

                    <div className="flex gap-4 border-t-4 border-dotted border-white/10 pt-4">
                        <button className="flex items-center gap-2 text-white/30 hover:text-[var(--hover-color)] font-black uppercase text-xs tracking-widest transition-colors" style={{ "--hover-color": colors.orangeJuice } as React.CSSProperties}>
                            <Heart size={18} strokeWidth={3} /> {Math.floor(Math.random() * 100) + 1}
                        </button>
                      <button className="flex items-center gap-2 text-white/30 hover:text-[var(--hover-color)] font-black uppercase text-xs tracking-widest transition-colors" style={{ "--hover-color": colors.waterfall } as React.CSSProperties}>
                        <MessageCircle size={18} strokeWidth={3} /> Analyze
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-black border-8 p-12 text-center shadow-hard-double rotate-1" style={{ borderColor: colors.classicRose }}>
              <div className="w-24 h-24 mx-auto mb-6 border-4 border-black flex items-center justify-center shadow-hard-double animate-wiggle" style={{ backgroundColor: colors.orangeJuice }}><Skull size={48} className="text-black" strokeWidth={3} /></div>
              <p className="text-4xl font-black uppercase text-white tracking-tighter">No Blueprints Found</p>
              <p className="font-bold mt-2 uppercase tracking-widest" style={{ color: colors.orangeJuice }}>Sir, the database is empty.</p>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}