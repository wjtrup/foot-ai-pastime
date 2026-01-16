import React, { useState, useRef } from 'react';
import { 
  Microscope, 
  ChevronRight, 
  AlertCircle, 
  RefreshCw, 
  Share2, 
  ShieldCheck, 
  Footprints,
  RotateCcw,
  Sparkles,
  Zap,
  Target,
  CheckCircle
} from 'lucide-react';
import { AppState, FootAnalysis } from './types';
import { generateFootReport } from './services/footReportService.js';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('home');
  const [image, setImage] = useState<string | null>(null);
  const [report, setReport] = useState<FootAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState<string>("正在初始化分析引擎...");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setErrorMsg(null);
        setState('upload');
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    
    setState('analyzing');
    setLoadingMsg("正在扫描足部特征...");
    
    const messages = [
      "正在提取生物特征...",
      "正在匹配性格基因库...",
      "正在生成分析报告...",
      "正在完成最终校验..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLoadingMsg(messages[i]);
        i++;
      }
    }, 1500);

    try {
      const result = await generateFootReport(image) as FootAnalysis;
      setReport(result);
      setState('result');
    } catch (e: any) {
      setErrorMsg(e.message || "分析过程出现异常，请重试");
      setState('upload');
    } finally {
      clearInterval(interval);
    }
  };

  const resetApp = () => {
    setState('home');
    setImage(null);
    setReport(null);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-[40%] left-[60%] w-[30vw] h-[30vw] bg-indigo-600/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[10%] right-[20%] w-[20vw] h-[20vw] bg-cyan-600/8 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Top decorative line */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 relative z-10 shadow-[0_0_20px_rgba(59,130,246,0.5)]"></div>

      <div className="w-full max-w-md flex flex-col items-center flex-1 px-6 pt-10 pb-8 relative z-10">
        {/* Header */}
        <header className="w-full flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-105">
                <Footprints size={22} className="text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping opacity-75"></div>
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-wide block">FOOT LAB AI</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">智能足相分析</span>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
            <div className={`w-2 h-2 rounded-full ${state === 'analyzing' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'}`}></div>
            <span className="text-[10px] font-medium text-slate-300 uppercase tracking-wider">{state === 'analyzing' ? '分析中' : '就绪'}</span>
          </div>
        </header>

        <main className="w-full flex-1 flex flex-col justify-center">
          {/* HOME PAGE */}
          {state === 'home' && (
            <div className="animate-in fade-in-up duration-700">
              <div className="glass-card rounded-[2rem] p-8 relative overflow-hidden group">
                {/* Decorative elements */}
                <div className="absolute top-[-30%] right={[-20%]} w-48 h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                
                {/* Floating particles */}
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
                    style={{
                      top: `${20 + Math.random() * 60}%`,
                      left: `${20 + Math.random() * 60}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${3 + Math.random() * 2}s`
                    }}
                  />
                ))}
                
                <div className="relative text-center">
                  {/* Icon container */}
                  <div className="relative inline-block mb-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-[2rem] flex items-center justify-center border border-white/10 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <Microscope size={40} className="text-blue-300 relative z-10" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/50">
                      <Sparkles size={14} className="text-white" />
                    </div>
                  </div>
                  
                  <h2 className="text-3xl font-black text-white mb-4 tracking-tight leading-tight">
                    发现你的
                    <span className="block text-gradient mt-1">隐藏性格密码</span>
                  </h2>
                  <p className="text-slate-300 text-base mb-8 leading-relaxed max-w-xs mx-auto">
                    AI 深度分析足部特征，解读隐藏的性格密码，生成专属你的命运报告
                  </p>
                  
                  <div className="space-y-5">
                    <button 
                      onClick={() => fileInputRef.current?.click()} 
                      className="w-full btn-primary group relative overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        开始分析 <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </button>
                    
                    <div className="flex items-center justify-center gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1">
                        <ShieldCheck size={12} className="text-emerald-400" />
                        <span>完全匿名</span>
                      </div>
                      <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                      <div className="flex items-center gap-1">
                        <Zap size={12} className="text-amber-400" />
                        <span>秒级分析</span>
                      </div>
                      <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                      <div className="flex items-center gap-1">
                        <Target size={12} className="text-blue-400" />
                        <span>精准解读</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature cards */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[
                  { icon: '🔬', title: '科学算法', desc: '深度学习模型' },
                  { icon: '🎯', title: '精准分析', desc: '多维度解读' },
                  { icon: '💎', title: '专属报告', desc: '个性化生成' }
                ].map((feature, i) => (
                  <div key={i} className="glass-card rounded-2xl p-4 text-center hover:bg-white/10 transition-colors duration-300">
                    <div className="text-2xl mb-2">{feature.icon}</div>
                    <div className="text-xs font-semibold text-white">{feature.title}</div>
                    <div className="text-[10px] text-slate-400">{feature.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* UPLOAD PAGE */}
          {state === 'upload' && image && (
            <div className="animate-in slide-up duration-500">
              <div className="glass-card rounded-[2rem] p-4 mb-6 relative overflow-hidden">
                <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
                
                <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-slate-800/50 relative shadow-inner">
                  <img src={image} alt="Uploaded foot" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 border-[10px] border-white/10 rounded-[1.5rem] pointer-events-none"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                  
                  {/* Overlay for error */}
                  {errorMsg && (
                    <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center animate-in zoom-in-95">
                      <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                        <AlertCircle size={32} className="text-red-400" />
                      </div>
                      <p className="text-white font-medium mb-6">{errorMsg}</p>
                      <button 
                        onClick={resetApp} 
                        className="btn-secondary text-sm"
                      >
                        重新选择
                      </button>
                    </div>
                  )}
                  
                  {/* Image quality indicator */}
                  {!errorMsg && (
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full flex items-center gap-2">
                      <CheckCircle size={12} className="text-emerald-400" />
                      <span className="text-[10px] text-white font-medium">图片已就绪</span>
                    </div>
                  )}
                </div>
              </div>
              
              {!errorMsg && (
                <div className="flex gap-4">
                  <button 
                    onClick={resetApp} 
                    className="flex-1 btn-secondary flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={18} /> 重新选择
                  </button>
                  <button 
                    onClick={runAnalysis} 
                    className="flex-[2] btn-primary flex items-center justify-center gap-2"
                  >
                    <Sparkles size={18} /> 开始分析
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ANALYZING PAGE */}
          {state === 'analyzing' && (
            <div className="flex flex-col items-center justify-center py-16 relative">
              {/* Animated rings */}
              <div className="relative mb-12 z-10">
                <div className="orbital-loader">
                  <div className="orbital-ring"></div>
                  <div className="orbital-ring"></div>
                  <div className="orbital-ring"></div>
                  <div className="orbital-center">
                    <RefreshCw size={20} className="text-white animate-spin" />
                  </div>
                </div>
              </div>
              
              <div className="text-center z-10">
                <h3 className="text-xl font-bold text-white mb-3">{loadingMsg}</h3>
                <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
              
              {/* Progress indicator */}
              <div className="mt-12 w-full max-w-xs z-10">
                <div className="flex justify-between text-xs text-slate-400 mb-2">
                  <span>正在处理</span>
                  <span>约需 5-10 秒</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 animate-pulse rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>
          )}

          {/* RESULT PAGE */}
          {state === 'result' && report && (
            <div className="animate-in fade-in-up duration-700 space-y-6 relative">
              {/* Decorative elements */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white/10 rounded-full"
                  style={{
                    top: `${5 + Math.random() * 90}%`,
                    left: `${5 + Math.random() * 90}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${2 + Math.random() * 2}s`
                  }}
                />
              ))}
              
              <div className="glass-card rounded-[2rem] overflow-hidden relative">
                {/* Top gradient bar */}
                <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"></div>
                
                {/* Seal/stamp */}
                <div className="absolute top-6 right-6 w-16 h-16 border-2 border-rose-500/30 rounded-full flex items-center justify-center rotate-12 opacity-60">
                  <div className="text-[8px] font-bold text-rose-400 text-center uppercase leading-tight">
                    Verified<br/>Foot Lab
                  </div>
                </div>

                {/* Header section */}
                <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 pb-6">
                  <h2 className="text-2xl font-black text-white mb-4 tracking-tight text-center">{report.title}</h2>
                  <div className="flex justify-center flex-wrap gap-2">
                    {report.personalityTraits.map((_, idx) => (
                      <span key={idx} className="tag-badge">
                        特征 {idx + 1}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content section */}
                <div className="p-8 space-y-6">
                  {/* Personality traits */}
                  <div>
                    <div className="flex items-center gap-2 text-blue-300 mb-4">
                      <Target size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">性格特征分析</span>
                    </div>
                    <ul className="space-y-4">
                      {report.personalityTraits.map((trait, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs font-bold">{idx + 1}</span>
                          </span>
                          <span className="text-sm text-slate-200 leading-relaxed">{trait}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Meme debunk */}
                  <div className="p-5 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl border border-amber-500/20">
                    <div className="flex items-center gap-2 text-amber-300 mb-2">
                      <AlertCircle size={14} />
                      <span className="text-xs font-bold uppercase tracking-wider">辟谣专区</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{report.memeDebunk}</p>
                  </div>

                  {/* Golden quote */}
                  <div className="pt-4 border-t border-white/10">
                    <blockquote className="text-lg text-white text-center leading-relaxed relative px-6">
                      <span className="absolute left-0 top-0 text-3xl text-blue-500/30">"</span>
                      <span className="italic">{report.goldenQuote}</span>
                      <span className="absolute right-0 bottom-0 text-3xl text-purple-500/30">"</span>
                    </blockquote>
                  </div>

                  {/* Compatibility score */}
                  <div className="pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-slate-300">适配度评分</span>
                      <span className="text-lg font-bold text-gradient">{report.compatibilityScore}%</span>
                    </div>
                    <div className="h-3 bg-slate-700/50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(168,85,247,0.5)]" 
                        style={{ width: `${report.compatibilityScore}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <p className="text-[10px] text-slate-500 text-center leading-tight pt-2">
                    {report.disclaimer}
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-4">
                <button onClick={resetApp} className="flex-1 btn-secondary flex items-center justify-center gap-2">
                  <RotateCcw size={18} /> 再测一次
                </button>
                <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                  <Share2 size={18} /> 分享结果
                </button>
              </div>
            </div>
          )}
        </main>

        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
        
        {/* Footer */}
        <footer className="w-full text-center py-6 mt-auto">
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500">
            <ShieldCheck size={10} />
            <span>Powered by AI Technology · Foot Lab 2025</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
