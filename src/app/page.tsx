"use client";

import { useState } from "react";
import { hashTools } from "@/utils/hash";
import { pxToRem, remToPx } from "@/utils/converter";
import { 
  ShieldCheck, RefreshCw, FileJson, Lock, 
  ArrowLeft, Copy, Globe, Zap, Check, 
  Clock, Palette, AlignLeft
} from "lucide-react";

export default function UltimateMegaDashboard() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // --- States for Tools ---
  const [inputText, setInputText] = useState("");
  const [px, setPx] = useState("16");
  const [rem, setRem] = useState("1");
  const [jsonText, setJsonText] = useState("");
  const [passLength, setPassLength] = useState(16);
  const [generatedPass, setGeneratedPass] = useState("");
  const [unixInput, setUnixInput] = useState(Math.floor(Date.now() / 1000).toString());
  const [jwtInput, setJwtInput] = useState("");
  const [colorInput, setColorInput] = useState("#3b82f6");
  const [loremCount, setLoremCount] = useState(3);

  // --- Utility Functions ---
  const copy = (text: string, id: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const decodeJWT = (token: string) => {
    try {
      if (!token) return "Waiting for input...";
      const parts = token.split('.');
      if (parts.length !== 3) return "Format JWT tidak valid.";
      return JSON.stringify(JSON.parse(window.atob(parts[1])), null, 2);
    } catch (e) { return "Gagal decode payload."; }
  };

  const generateLorem = () => {
    const base = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ";
    let result = "";
    for(let i = 0; i < loremCount; i++) result += base + "\n\n";
    setInputText(result.trim());
  };

  const tools = [
    { id: "hash", title: "Security Vault", desc: "MD5, SHA256 & Bcrypt", icon: <ShieldCheck size={28}/>, color: "from-blue-500 to-cyan-400" },
    { id: "converter", title: "Unit Scaler", desc: "Pixels & Root EM", icon: <RefreshCw size={28}/>, color: "from-purple-600 to-pink-500" },
    { id: "json", title: "JSON Architect", desc: "Beautify & Minify", icon: <FileJson size={28}/>, color: "from-yellow-400 to-orange-500" },
    { id: "pass", title: "Key Gen", desc: "Entropy Password Generator", icon: <Lock size={28}/>, color: "from-green-400 to-emerald-600" },
    { id: "unix", title: "Epoch Time", desc: "Unix to Human Date", icon: <Clock size={28}/>, color: "from-red-500 to-rose-400" },
    { id: "jwt", title: "JWT Decoder", desc: "Token Payload Debugger", icon: <Globe size={28}/>, color: "from-indigo-500 to-purple-400" },
    { id: "color", title: "Color Lab", desc: "HEX & Preview Lab", icon: <Palette size={28}/>, color: "from-teal-400 to-emerald-500" },
    { id: "lorem", title: "Lorem Gen", desc: "Gen-Z Dummy Text", icon: <AlignLeft size={28}/>, color: "from-pink-500 to-rose-400" },
  ];

  if (!activeTab) {
    return (
      <main className="min-h-screen bg-[#020617] text-white p-6 md:p-20 font-sans selection:bg-blue-500/30 flex flex-col">
        <div className="max-w-6xl mx-auto flex-1 w-full text-left">
          <header className="mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-[10px] font-black tracking-[0.3em] uppercase bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              <Zap size={12} className="fill-current"/> NEURAL LINK: ONLINE
            </div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent italic leading-none">
              HYPER.DEV
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-medium leading-relaxed">
              "Zero-latency toolset for the high-velocity developer. Fast. Local. Essential."
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20">
            {tools.map((tool) => (
              <div key={tool.id} onClick={() => setActiveTab(tool.id)}
                className="group relative bg-gray-900/20 border border-gray-800/50 p-8 rounded-[2.5rem] cursor-pointer overflow-hidden transition-all hover:scale-[1.05] hover:bg-gray-800/40 hover:border-blue-500/50 active:scale-95 shadow-2xl"
              >
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-20 blur-[60px] transition-opacity`} />
                <div className={`mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br ${tool.color} text-black shadow-lg`}>
                  {tool.icon}
                </div>
                <h3 className="text-2xl font-black mb-1 tracking-tight">{tool.title}</h3>
                <p className="text-gray-500 font-bold text-xs tracking-wide">{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- MINIMAL FOOTER --- */}
        <footer className="max-w-6xl mx-auto w-full border-t border-gray-800/50 pt-10 pb-10 flex justify-between items-center">
          <div className="flex flex-col text-left">
            <span className="text-xl font-black tracking-tighter text-white mb-1 italic">HYPER.DEV</span>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest italic decoration-blue-500">© 2026 Hikmal Apriliano</p>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-700">
            v1.4.0
          </div>
        </footer>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#020617] text-white p-6 md:p-16 font-sans">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => {setActiveTab(null); setInputText("");}} className="group flex items-center gap-3 mb-16 text-gray-500 hover:text-white transition-all font-black uppercase text-[10px] tracking-[0.4em]">
          <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform"/> Close Terminal
        </button>

        <div className="bg-gray-900/40 border border-gray-800/50 p-10 md:p-16 rounded-[4rem] backdrop-blur-3xl shadow-2xl relative overflow-hidden">
          
          {activeTab === 'hash' && (
            <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500 relative text-left">
              <ToolHeader icon={<ShieldCheck size={32}/>} title="Security Vault" color="text-blue-400" />
              <textarea value={inputText} onChange={(e) => setInputText(e.target.value)}
                className="w-full bg-black/40 border border-gray-800 rounded-[2rem] p-8 text-xl focus:ring-2 ring-blue-500 outline-none h-48 resize-none transition-all placeholder:text-gray-700"
                placeholder="Paste raw data here..." />
              <div className="space-y-4">
                <HashRow label="MD5" value={hashTools.md5(inputText)} copy={() => copy(hashTools.md5(inputText), 'md5')} copied={copiedId === 'md5'} />
                <HashRow label="SHA-256" value={hashTools.sha256(inputText)} copy={() => copy(hashTools.sha256(inputText), 'sha')} copied={copiedId === 'sha'} />
                <HashRow label="BCRYPT" value={inputText ? hashTools.bcryptHash(inputText) : ""} isSecure copy={() => copy(hashTools.bcryptHash(inputText), 'bc')} copied={copiedId === 'bc'} />
              </div>
            </div>
          )}

          {activeTab === 'converter' && (
            <div className="space-y-12 animate-in slide-in-from-bottom-10 duration-500">
              <ToolHeader icon={<RefreshCw size={32}/>} title="Unit Scaler" color="text-purple-400" />
              <div className="grid md:grid-cols-2 gap-10">
                <InputGroup label="Pixels" value={px} onChange={(val: string) => {setPx(val); setRem(pxToRem(Number(val)))}} color="ring-purple-500" />
                <InputGroup label="REM" value={rem} onChange={(val: string) => {setRem(val); setPx(remToPx(Number(val)))}} color="ring-pink-500" />
              </div>
            </div>
          )}

          {activeTab === 'json' && (
            <div className="space-y-6 animate-in fade-in duration-500 text-left">
              <ToolHeader icon={<FileJson size={32}/>} title="JSON Architect" color="text-yellow-400" />
              <div className="flex gap-4">
                <button onClick={() => { try { setJsonText(JSON.stringify(JSON.parse(jsonText), null, 2)) } catch(e) { alert("Invalid JSON format") }}} className="flex-1 bg-yellow-500 text-black font-black py-4 rounded-2xl hover:bg-yellow-400 transition-all active:scale-95 text-xs">Prettify</button>
                <button onClick={() => { try { setJsonText(JSON.stringify(JSON.parse(jsonText))) } catch(e) { alert("Invalid JSON") }}} className="flex-1 bg-gray-800 text-white font-black py-4 rounded-2xl hover:bg-gray-700 transition-all active:scale-95 text-xs">Minify</button>
              </div>
              <textarea value={jsonText} onChange={(e) => setJsonText(e.target.value)} className="w-full bg-black/40 border border-gray-800 rounded-[2.5rem] p-8 text-sm font-mono text-yellow-200 focus:ring-2 ring-yellow-500 outline-none h-[400px] resize-none" placeholder='{"status": "waiting"}' />
            </div>
          )}

          {activeTab === 'pass' && (
            <div className="space-y-10 animate-in zoom-in-90 duration-500">
              <ToolHeader icon={<Lock size={32}/>} title="Key Generator" color="text-green-400" />
              <div className="space-y-8 bg-black/20 p-8 rounded-[3rem] border border-gray-800">
                <div className="flex justify-between font-black text-[10px] uppercase tracking-widest text-gray-500"><span>Length: {passLength}</span></div>
                <input type="range" min="8" max="64" value={passLength} onChange={(e) => setPassLength(Number(e.target.value))} className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-green-500" />
                <button onClick={() => {
                  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
                  let pass = ""; for(let i=0; i<passLength; i++) pass += charset.charAt(Math.floor(Math.random()*charset.length));
                  setGeneratedPass(pass);
                }} className="w-full bg-green-500 text-black font-black py-5 rounded-2xl text-lg hover:bg-green-400 transition-all shadow-[0_10px_40px_rgba(34,197,94,0.3)] active:scale-95">GENERATE NEW KEY</button>
                {generatedPass && <div onClick={() => copy(generatedPass, 'pass')} className="p-6 bg-black/60 border border-green-900/30 rounded-2xl text-center font-mono text-green-400 cursor-pointer hover:border-green-500 transition-all break-all">{generatedPass}</div>}
              </div>
            </div>
          )}

          {activeTab === 'unix' && (
            <div className="space-y-10 animate-in fade-in duration-500">
              <ToolHeader icon={<Clock size={32}/>} title="Epoch Time" color="text-red-400" />
              <input type="text" value={unixInput} onChange={(e) => setUnixInput(e.target.value)}
                className="w-full bg-black/40 border border-gray-800 rounded-[2rem] p-10 text-5xl font-black text-center outline-none focus:ring-4 ring-red-500" />
              <div className="p-10 bg-black/60 border border-gray-800 rounded-[2.5rem] text-center shadow-inner">
                <p className="text-[10px] font-black uppercase text-gray-500 mb-2 tracking-[0.3em]">Human Date</p>
                <p className="text-4xl font-black text-white">{!isNaN(Number(unixInput)) ? new Date(Number(unixInput) * 1000).toLocaleString() : "Invalid Timestamp"}</p>
              </div>
            </div>
          )}

          {activeTab === 'jwt' && (
            <div className="space-y-10 animate-in slide-in-from-right-10 duration-500 text-left">
              <ToolHeader icon={<Globe size={32}/>} title="JWT Decoder" color="text-indigo-400" />
              <textarea value={jwtInput} onChange={(e) => setJwtInput(e.target.value)} className="w-full bg-black/40 border border-gray-800 rounded-[2rem] p-6 text-[10px] font-mono text-indigo-300 focus:ring-2 ring-indigo-500 h-32 resize-none" placeholder="Paste JWT Header.Payload.Signature..." />
              <div className="p-8 bg-black/60 border border-gray-800 rounded-[2.5rem]">
                <p className="text-[10px] font-black uppercase text-gray-500 mb-4 tracking-[0.2em]">Decoded Payload</p>
                <pre className="text-xs font-mono text-indigo-400 overflow-auto max-h-64 whitespace-pre-wrap leading-relaxed">{decodeJWT(jwtInput)}</pre>
              </div>
            </div>
          )}

          {activeTab === 'color' && (
            <div className="space-y-10 animate-in zoom-in-95 duration-500">
              <ToolHeader icon={<Palette size={32}/>} title="Color Lab" color="text-teal-400" />
              <div className="flex flex-col items-center gap-8">
                <div style={{ backgroundColor: colorInput }} className="w-48 h-48 rounded-full shadow-2xl border-4 border-gray-800 transition-all duration-700" />
                <input type="text" value={colorInput} onChange={(e) => setColorInput(e.target.value)} className="w-full bg-black/40 border border-gray-800 rounded-[2rem] p-10 text-6xl font-black text-center outline-none focus:ring-4 ring-teal-500 uppercase transition-all" />
              </div>
            </div>
          )}

          {activeTab === 'lorem' && (
            <div className="space-y-10 animate-in fade-in duration-500">
              <ToolHeader icon={<AlignLeft size={32}/>} title="Lorem Ipsum" color="text-pink-400" />
              <div className="flex items-center justify-between bg-black/20 p-6 rounded-[2rem] border border-gray-800">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest text-left">Paragraphs</span>
                  <input type="number" min="1" max="10" value={loremCount} onChange={(e) => setLoremCount(Number(e.target.value))} className="w-20 bg-gray-900 border border-gray-800 rounded-xl px-3 py-2 text-pink-400 font-bold outline-none ring-pink-500 focus:ring-1" />
                </div>
                <button onClick={generateLorem} className="bg-pink-600 hover:bg-pink-500 text-white font-black px-8 py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-pink-600/20 text-xs">GENERATE</button>
              </div>
              {inputText && (
                <div className="relative group animate-in slide-in-from-bottom-4 text-left">
                  <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => copy(inputText, 'lorem_copy')} className="p-3 bg-white/10 hover:bg-white/20 rounded-xl backdrop-blur-md">
                      {copiedId === 'lorem_copy' ? <Check size={18} className="text-green-500"/> : <Copy size={18}/>}
                    </button>
                  </div>
                  <div className="w-full bg-black/40 border border-gray-800 rounded-[2.5rem] p-10 text-gray-400 leading-relaxed font-medium max-h-[400px] overflow-y-auto">
                    {inputText}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </main>
  );
}

// --- HELPER COMPONENTS ---

function ToolHeader({ icon, title, color }: any) {
  return (
    <div className="flex items-center gap-6">
      <div className={`p-4 bg-gray-800 rounded-2xl shadow-inner ${color}`}>{icon}</div>
      <h2 className="text-5xl font-black tracking-tighter leading-none">{title}</h2>
    </div>
  );
}

function InputGroup({ label, value, onChange, color }: any) {
  return (
    <div className="space-y-4">
      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 ml-2">{label}</label>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className={`w-full bg-black/40 border border-gray-800 rounded-[2.5rem] p-10 text-6xl font-black text-center focus:ring-4 ${color} outline-none transition-all shadow-2xl`} />
    </div>
  );
}

function HashRow({ label, value, copy, copied, isSecure }: any) {
  return (
    <div className="flex items-center justify-between p-6 bg-black/30 border border-gray-800 rounded-[2rem] hover:border-gray-600 transition-all group overflow-hidden text-left">
      <div className="flex flex-col min-w-0">
        <span className={`text-[9px] font-black uppercase tracking-[0.2em] mb-2 ${isSecure ? 'text-red-500' : 'text-blue-500'}`}>{label}</span>
        <span className="font-mono text-[10px] text-gray-500 truncate pr-4">{value || "---"}</span>
      </div>
      <button onClick={copy} className="p-4 bg-gray-800/50 rounded-xl hover:bg-white hover:text-black transition-all flex-shrink-0 active:scale-95">
        {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
      </button>
    </div>
  );
}