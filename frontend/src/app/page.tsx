"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Sparkles,
  Linkedin,
  Copy,
  Check,
  RefreshCw,
  Zap,
  MessageSquare,
  Hash,
  ArrowRight,
  Target
} from "lucide-react";
import axios from "axios";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("post");

  const handleGenerate = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    setResult(null);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    try {
      const response = await axios.post(`${apiUrl}/api/generate`, { idea });
      setResult(response.data);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Something went wrong. Please make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const tabs = [
    { id: "post", label: "LinkedIn Post", icon: <Linkedin size={18} /> },
    { id: "thread", label: "Thread", icon: <Zap size={18} /> },
    { id: "hooks", label: "Hooks", icon: <ArrowRight size={18} /> },
    { id: "comments", label: "Comments", icon: <MessageSquare size={18} /> },
    { id: "hashtags", label: "Hashtags", icon: <Hash size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
      </div>

      <nav className="border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              L
            </div>
            <span className="text-xl font-bold tracking-tight">LinkedIn<span className="text-indigo-400">AI</span></span>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 rounded-full border border-slate-700 hover:bg-slate-800 transition-colors text-sm font-medium">
              Docs
            </button>
            <button className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20 text-sm font-medium">
              Join Discord
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6 inline-block">
            Powered by GPT-4 & CrewAI
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
            Generate Viral <span className="text-gradient">LinkedIn Content</span> in Seconds
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Stop staring at a blank screen. Let our multi-agent AI squad handle your LinkedIn strategy, post generation, hooks, and engagement.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-2 mb-12 shadow-2xl glow"
        >
          <div className="relative group">
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Explain your idea (e.g., 'The future of AI in remote work' or '3 lessons I learned from failing a startup')..."
              className="w-full bg-slate-900/50 rounded-2xl p-6 pt-8 text-lg focus:outline-none min-h-[160px] resize-none border border-transparent focus:border-indigo-500/30 transition-all placeholder:text-slate-500"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !idea}
              className={cn(
                "absolute bottom-4 right-4 px-6 py-3 rounded-xl flex items-center gap-2 font-bold transition-all shadow-xl shadow-indigo-500/20",
                idea ? "bg-indigo-600 hover:bg-indigo-500 text-white" : "bg-slate-800 text-slate-500 cursor-not-allowed"
              )}
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={20} />
                  <span>Researching...</span>
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  <span>Generate Content</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" />
            </div>
            <p className="text-slate-400 animate-pulse font-medium">Our agents are brainstorming your viral content...</p>
          </div>
        )}

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap gap-2 p-1 bg-slate-900/50 border border-slate-800 rounded-2xl">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                      activeTab === tab.id
                        ? "bg-slate-800 text-indigo-400 shadow-lg ring-1 ring-slate-700"
                        : "text-slate-400 hover:bg-slate-800/50"
                    )}
                  >
                    {tab.icon}
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="glass rounded-3xl p-8 shadow-xl min-h-[400px]">
                {activeTab === 'post' && (
                  <ContentBlock
                    title="Polished LinkedIn Post"
                    content={result.post}
                    id="post"
                    onCopy={copyToClipboard}
                    copied={copied === 'post'}
                    badge="Ready to Publish"
                  />
                )}
                {activeTab === 'thread' && (
                  <ContentBlock
                    title="LinkedIn Thread Series"
                    content={result.thread}
                    id="thread"
                    onCopy={copyToClipboard}
                    copied={copied === 'thread'}
                  />
                )}
                {activeTab === 'hooks' && (
                  <ContentBlock
                    title="Attention-Grabbing Hooks"
                    content={result.hooks}
                    id="hooks"
                    onCopy={copyToClipboard}
                    copied={copied === 'hooks'}
                  />
                )}
                {activeTab === 'comments' && (
                  <ContentBlock
                    title="Engagement Comments"
                    content={result.comments}
                    id="comments"
                    onCopy={copyToClipboard}
                    copied={copied === 'comments'}
                  />
                )}
                {activeTab === 'hashtags' && (
                  <ContentBlock
                    title="Optimized Hashtags"
                    content={result.hashtags}
                    id="hashtags"
                    onCopy={copyToClipboard}
                    copied={copied === 'hashtags'}
                  />
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass rounded-3xl p-6 border-indigo-500/10">
                  <div className="flex items-center gap-2 text-indigo-400 mb-4">
                    <Target size={20} />
                    <h3 className="font-bold">Strategy Analysis</h3>
                  </div>
                  <p className="text-slate-400 text-sm whitespace-pre-wrap">{result.analysis}</p>
                </div>
                <div className="glass rounded-3xl p-6 border-cyan-500/10">
                  <div className="flex items-center gap-2 text-cyan-400 mb-4">
                    <Sparkles size={20} />
                    <h3 className="font-bold">Optimization Tips</h3>
                  </div>
                  <p className="text-slate-400 text-sm whitespace-pre-wrap">{result.optimization}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 border-t border-slate-900 text-center">
        <p className="text-slate-500 text-sm">© 2026 LinkedInAI. Built with ❤️ for content creators.</p>
      </footer>
    </div>
  );
}

function ContentBlock({ title, content, id, onCopy, copied, badge }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">{title}</h2>
          {badge && <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold border border-emerald-500/20">{badge}</span>}
        </div>
        <button
          onClick={() => onCopy(content, id)}
          className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all border border-slate-700 active:scale-95 group"
        >
          {copied ? <Check className="text-emerald-400" size={20} /> : <Copy className="group-hover:text-indigo-400 transition-colors" size={20} />}
        </button>
      </div>
      <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800/50 leading-relaxed whitespace-pre-wrap text-slate-200">
        {content || "No content generated."}
      </div>
    </div>
  );
}

function cn(...inputs: any) {
  return inputs.filter(Boolean).join(" ");
}
