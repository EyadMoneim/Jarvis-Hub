"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Home as HomeIcon, MessageSquare, Bell, Heart, MessageCircle, 
  Activity, Send, Search, Zap, Star, Hexagon, Cpu, Shield
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function FeedPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("Sir");
  const [userRole, setUserRole] = useState("CHIEF ENGINEER");
  const [posts, setPosts] = useState<any[]>([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [commentInputs, setCommentInputs] = useState<{[key: string]: string}>({});
  const [unreadNotifs, setUnreadNotifs] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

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
    const storedName = localStorage.getItem("user_name");
    if (storedName) setUserName(storedName);
    
    if (myId) {
      // جلب بيانات البروفايل
      fetch(`https://eyadmoneim-jarvis-hub.hf.space/users/${myId}/profile`)
        .then(res => res.json())
        .then(data => {
          if (data.user && data.user.role) setUserRole(data.user.role);
        })
        .catch(err => console.error(err));

      // جلب عدد الإشعارات غير المقروءة
      fetch(`https://eyadmoneim-jarvis-hub.hf.space/notifications/${myId}`)
        .then(res => res.json())
        .then(data => setUnreadNotifs(data.unread_count))
        .catch(err => console.error(err));
    }
    fetchPosts();
  }, [myId]);

  // نظام البحث العصبي
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchQuery.trim()) {
        try {
          const res = await fetch(`https://eyadmoneim-jarvis-hub.hf.space/users/search?q=${searchQuery}`);
          if (res.ok) setSearchResults(await res.json());
        } catch (err) { console.error("Search failed:", err); }
      } else {
        setSearchResults([]);
      }
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const fetchPosts = async () => {
  try {
    const res = await fetch("https://eyadmoneim-jarvis-hub.hf.space/posts");
    if (res.ok) setPosts(await res.json());
  } catch (err) { console.error(err); }
};

  const handleCreatePost = async () => {
    if (!newPostContent.trim()) return;
    setLoading(true);
    try {
      await fetch(`https://eyadmoneim-jarvis-hub.hf.space/posts?author_id=${myId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Blueprint", content: newPostContent, category: "General" }),
      });
      setNewPostContent("");
      fetchPosts();
    } finally { setLoading(false); }
  };

  const handleLike = async (postId: string) => {
    try {
      const res = await fetch(`https://eyadmoneim-jarvis-hub.hf.space/posts/${postId}/like?user_id=${myId}`, { method: "POST" });
      if (res.ok) fetchPosts(); // تحديث فوري للحالة
    } catch (err) { console.error(err); }
  };

  const handleComment = async (postId: string) => {
    const content = commentInputs[postId];
    if (!content?.trim()) return;
    try {
      const res = await fetch(`https://eyadmoneim-jarvis-hub.hf.space/posts/${postId}/comments?user_id=${myId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content })
      });
      if (res.ok) {
        setCommentInputs({ ...commentInputs, [postId]: "" });
        fetchPosts(); 
      }
    } catch (err) { console.error(err); }
  };

  return (
    <main className="min-h-screen relative overflow-x-hidden p-4 md:p-8 bg-[#0D0D1A] text-white font-sans">
      
      {/* 🧩 1. Background Layers */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${colors.classicRose} 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: `linear-gradient(${colors.waterfall} 0.5px, transparent 0.5px), linear-gradient(90deg, ${colors.waterfall} 0.5px, transparent 0.5px)`, backgroundSize: '100px 100px' }} />
      
      {/* 🧊 2. Floating Elements */}
      <div className="fixed top-10 left-10 opacity-20 animate-float z-0" style={{ color: colors.waterfall }}><Hexagon size={100} /></div>
      <div className="fixed bottom-20 right-10 opacity-20 animate-float-reverse z-0" style={{ color: colors.classicRose }}><Star size={80} /></div>

      {/* 🚀 3. NAVBAR (Stark Command Interface) */}
      <nav className="w-full max-w-7xl mx-auto p-4 mb-10 flex justify-between items-center bg-black/60 backdrop-blur-2xl border-4 rounded-2xl shadow-hard-double sticky top-4 z-50" style={{ borderColor: colors.waterfall }}>
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => router.push("/feed")}>
          <div className="w-12 h-12 p-1.5 border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] group-hover:-translate-y-1 transition-transform overflow-hidden bg-black" style={{ borderColor: colors.orangeJuice }}>
            <img src="/logo.svg" alt="JARVIS" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl font-black italic tracking-tighter hidden lg:block uppercase" style={{ textShadow: `2px 2px 0px ${colors.classicRose}` }}>JARVIS<span style={{ color: colors.waterfall }}>HUB</span></h1>
        </div>
        
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md mx-8 hidden md:block group">
          <input 
            type="text" placeholder="Scanning neural network..." 
            className="w-full bg-black border-4 text-white py-3 pl-12 pr-4 rounded-full font-bold placeholder:text-gray-600 focus:outline-none transition-all shadow-[4px_4px_0px_#000]"
            style={{ borderColor: colors.rustyGold }}
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: colors.waterfall }} size={20} strokeWidth={3} />
          
          {searchResults.length > 0 && (
            <div className="absolute top-[120%] left-0 w-full bg-black border-4 p-2 z-50 rounded-2xl shadow-hard-triple" style={{ borderColor: colors.classicRose }}>
              {searchResults.map(u => (
                <div 
                  key={u.id}
                  style={{ "--hover-color": colors.waterfall } as React.CSSProperties}
                  className="flex items-center gap-4 p-3 hover:text-black hover:bg-[var(--hover-color)] rounded-xl cursor-pointer transition-colors font-bold"
                  onClick={() => { router.push(`/profile/${u.id}`); setSearchQuery(""); }}
                >
                  <div className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center text-black font-black text-lg" style={{ backgroundColor: colors.orangeJuice }}>{u.name[0]}</div>
                  <span>{u.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 🛠️ Improved Navbar Icons with Badges */}
        <div className="flex gap-4">
          <button onClick={() => router.push("/feed")} 
            className="relative p-3 bg-black border-2 rounded-full transition-all group hover:scale-110 shadow-[0_0_15px_rgba(251,202,3,0.1)] hover:shadow-[0_0_20px_rgba(251,202,3,0.5)]" 
            style={{ borderColor: colors.orangeJuice }}>
            <HomeIcon size={22} style={{ color: colors.orangeJuice }} strokeWidth={2.5} />
          </button>

          <button onClick={() => router.push("/chat")} 
            className="relative p-3 bg-black border-2 rounded-full transition-all group hover:scale-110 shadow-[0_0_15px_rgba(103,199,235,0.1)] hover:shadow-[0_0_20px_rgba(103,199,235,0.5)]" 
            style={{ borderColor: colors.waterfall }}>
            <MessageSquare size={22} style={{ color: colors.waterfall }} strokeWidth={2.5} />
          </button>

          <button onClick={() => router.push("/notifications")} 
            className="relative p-3 bg-black border-2 rounded-full transition-all group hover:scale-110 shadow-[0_0_15px_rgba(170,5,5,0.1)] hover:shadow-[0_0_20px_rgba(170,5,5,0.5)]" 
            style={{ borderColor: colors.classicRose }}>
            <Bell size={22} className="group-hover:animate-bounce" style={{ color: colors.classicRose }} strokeWidth={2.5} />
            {unreadNotifs > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 text-white text-[11px] font-black rounded-full flex items-center justify-center border-2 border-black animate-pulse"
                style={{ backgroundColor: colors.classicRose }}>
                {unreadNotifs}
              </span>
            )}
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
        
        {/* 🃏 LEFT SIDEBAR */}
        <div className="hidden md:block col-span-1">
          <div className="bg-black border-8 p-6 text-center sticky top-32 rounded-3xl shadow-hard-triple -rotate-1 hover:rotate-0 transition-transform" style={{ borderColor: colors.classicRose }}>
            <div 
              onClick={() => router.push(`/profile/${myId}`)}
              className="w-24 h-24 mx-auto rounded-full border-4 flex items-center justify-center bg-black mb-6 shadow-hard-double cursor-pointer overflow-hidden"
              style={{ borderColor: colors.waterfall }}
            >
               <img src="/logo.svg" alt="SIR" className="w-16 h-16 object-contain" />
            </div>
            <h2 className="font-black text-2xl uppercase tracking-tight">SIR {userName}</h2>
            <div className="inline-block mt-3 border-2 border-black px-3 py-1 rotate-3 shadow-[4px_4px_0px_var(--classicRose)]" style={{ backgroundColor: colors.orangeJuice }}>
              <p className="text-[10px] text-black font-black uppercase tracking-[0.2em]">{userRole}</p>
            </div>
          </div>
        </div>

        {/* 📢 CENTER FEED */}
        <div className="col-span-1 md:col-span-2 flex flex-col gap-10">
          
          {/* Create Post */}
          <div className="bg-black border-8 p-6 rounded-3xl shadow-hard-triple rotate-1" style={{ borderColor: colors.orangeJuice }}>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 shrink-0 rounded-xl border-2 border-black flex items-center justify-center text-white font-black text-xl shadow-[4px_4px_0px_#000]" style={{ backgroundColor: colors.sanguine }}>{userName[0]}</div>
              <textarea 
                value={newPostContent} onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Awaiting your next neural blueprint, Sir..." 
                className="w-full bg-white/5 border-4 text-white py-4 px-5 rounded-2xl text-lg font-bold placeholder:text-gray-700 focus:outline-none transition-all min-h-[100px]" 
                style={{ borderColor: colors.waterfall }}
              />
            </div>
            <div className="flex justify-end mt-4">
              <button 
                onClick={handleCreatePost} disabled={loading || !newPostContent.trim()} 
                className="text-white border-4 border-black px-8 py-3 rounded-full font-black uppercase tracking-widest transition-colors shadow-hard-double disabled:opacity-50 flex items-center gap-2"
                style={{ backgroundColor: colors.classicRose }}
              >
                <Zap size={20} /> {loading ? "Syncing..." : "Deploy Blueprint"}
              </button>
            </div>
          </div>

          {/* Posts Loop */}
          {posts.map((post, index) => {
            const cardColor = index % 2 === 0 ? colors.waterfall : colors.rustyGold;
            return (
              <motion.div 
                key={post.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} 
                className={`bg-black border-4 p-6 rounded-[2rem] shadow-hard-double ${index % 3 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform`}
                style={{ borderColor: cardColor }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full border-4 border-black flex items-center justify-center font-black text-xl text-black shadow-[4px_4px_0px_#000]" style={{ backgroundColor: index % 2 === 0 ? colors.classicRose : colors.orangeJuice }}>{post.author_name ? post.author_name[0] : "U"}</div>
                  <div>
                    <h3 onClick={() => router.push(`/profile/${post.author_id}`)} className="font-black text-xl uppercase tracking-tight cursor-pointer hover:underline decoration-4" style={{ textDecorationColor: colors.waterfall }}>{post.author_name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-50">{new Date(post.created_at).toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-xl font-bold leading-relaxed mb-8">{post.content}</p>

                {/* 🛠️ Action Buttons with CSS Variable Fix */}
                <div className="flex gap-4 border-t-4 border-dotted border-white/10 pt-4">
                  <button onClick={() => handleLike(post.id)} 
                    className="flex items-center gap-2 text-white/30 hover:text-[var(--h-color)] font-black uppercase text-xs tracking-widest transition-colors"
                    style={{ "--h-color": colors.orangeJuice } as React.CSSProperties}>
                    <Heart size={18} strokeWidth={3} /> Endorse
                  </button>
                  <button className="flex items-center gap-2 text-white/30 hover:text-[var(--h-color)] font-black uppercase text-xs tracking-widest transition-colors"
                    style={{ "--h-color": colors.waterfall } as React.CSSProperties}>
                    <MessageCircle size={18} strokeWidth={3} /> Analyze
                  </button>
                </div>

                {/* Comment Input */}
                <div className="relative flex items-center gap-3 bg-white/5 p-2 rounded-full border-4 mt-6" style={{ borderColor: colors.rustyGold }}>
                  <input 
                    type="text" placeholder="Sir, append your analysis here..." 
                    className="flex-1 bg-transparent border-none py-2 px-4 text-sm font-bold placeholder:text-gray-800 focus:outline-none"
                    value={commentInputs[post.id] || ""} onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  />
                  <button onClick={() => handleComment(post.id)} className="p-3 rounded-full border-2 border-black transition-colors" style={{ backgroundColor: colors.waterfall, color: 'black' }}><Send size={18} strokeWidth={3} /></button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 📈 RIGHT SIDEBAR */}
        <div className="hidden md:block col-span-1">
          <div className="bg-black border-8 p-6 sticky top-32 rounded-3xl shadow-hard-triple rotate-1" style={{ borderColor: colors.rustyGold }}>
            <div className="border-4 border-black p-2 mb-8 -rotate-2" style={{ backgroundColor: colors.classicRose }}>
              <h3 className="text-white font-black flex items-center justify-center gap-2 text-lg uppercase tracking-widest"><Cpu size={24} strokeWidth={3} className="animate-pulse"/> System Logs</h3>
            </div>
            <div className="space-y-6">
              {[ { tag: "#Mark_85_Protocols", count: "1.2k scans", color: colors.waterfall }, { tag: "#Stark_Exhibition", count: "854 logs", color: colors.orangeJuice } ].map((trend, i) => (
                <div key={i} className="group cursor-pointer border-l-4 pl-4 transition-all hover:pl-6" style={{ borderColor: trend.color }}>
                  <p className="font-black text-lg text-white group-hover:underline" style={{ textDecorationColor: trend.color }}>{trend.tag}</p>
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-widest mt-1">{trend.count}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}