
import React, { useState, useRef } from 'react';
import { 
  Microscope, 
  ChevronRight, 
  AlertCircle, 
  RefreshCw, 
  Share2, 
  ShieldCheck, 
  Footprints,
  Camera,
  RotateCcw
} from 'lucide-react';
import { AppState, FootAnalysis } from './types';
import { analyzeFootImage } from './geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('home');
  const [image, setImage] = useState<string | null>(null);
  const [report, setReport] = useState<FootAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState<string>("专家组正在紧急会诊...");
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
    setLoadingMsg("正在扫描足部几何数据...");
    
    // 模拟不同阶段的文案更新
    const messages = ["正在提取趾间距代码...", "正在检索老梗数据库...", "正在生成性格画像...", "正在盖上实验室钢印..."];
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLoadingMsg(messages[i]);
        i++;
      }
    }, 1500);

    try {
      const result = await analyzeFootImage(image);
      setReport(result);
      setState('result');
    } catch (e) {
      setErrorMsg("实验室光纤被猫叼走了，请重试 😂");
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
  };

  return (
    <div className="min-h-screen-safe flex flex-col items-center bg-[#F8FAFC] text-slate-800 font-sans">
      {/* 顶部状态栏装饰 */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"></div>
      
      <div className="w-full max-w-md flex flex-col items-center flex-1 px-6 pt-8 pb-12">
        {/* Header */}
        <div className="w-full flex justify-between items-center mb-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Footprints size={18} className="text-white" />
            </div>
            <span className="text-xs font-black tracking-widest text-slate-400 uppercase">Foot Lab AI</span>
          </div>
          <div className="px-3 py-1 bg-white border border-slate-200 rounded-full flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${state === 'analyzing' ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`}></div>
            <span className="text-[10px] font-bold text-slate-500">{state === 'analyzing' ? 'WORKING' : 'ONLINE'}</span>
          </div>
        </div>

        <main className="w-full flex-1 flex flex-col justify-center">
          {state === 'home' && (
            <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-blue-500/5 border border-slate-100 animate-in fade-in zoom-in-95 duration-500">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <Microscope className="text-blue-600" size={32} />
              </div>
              <h2 className="text-3xl font-black mb-4 tracking-tight leading-tight">
                你的脚丫<br/><span className="text-blue-600">隐藏着什么代码？</span>
              </h2>
              <p className="text-slate-500 text-sm mb-10 leading-relaxed">
                上传一张脚的照片，AI 实验室将为您生成一份基于几何学（胡编乱造）的性格研究报告。
              </p>
              
              <div className="space-y-4">
                <button 
                  onClick={() => fileInputRef.current?.click()} 
                  className="w-full bg-[#0052D9] hover:bg-blue-700 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]"
                >
                  开始采样 <ChevronRight size={20} />
                </button>
                <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-medium uppercase tracking-tighter">
                  <ShieldCheck size={12} /> 无需登录 · 阅后即焚 · 纯属娱乐
                </div>
              </div>
            </div>
          )}

          {state === 'upload' && image && (
            <div className="animate-in slide-in-from-bottom-8 duration-500">
              <div className="bg-white p-4 rounded-[2.5rem] shadow-xl border border-slate-100 mb-8 overflow-hidden">
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-100 relative group">
                  <img src={image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 border-[12px] border-white/20 rounded-[2rem] pointer-events-none"></div>
                  
                  {errorMsg && (
                    <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center animate-in zoom-in-95">
                      <AlertCircle size={48} className="text-rose-500 mb-4" />
                      <p className="text-slate-800 font-bold mb-6 leading-relaxed">{errorMsg}</p>
                      <button 
                        onClick={() => { setErrorMsg(null); setImage(null); setState('home'); }} 
                        className="bg-slate-900 text-white px-8 py-3 rounded-xl text-sm font-bold active:scale-95"
                      >
                        换张照片试试
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              {!errorMsg && (
                <div className="flex gap-4">
                  <button 
                    onClick={() => setImage(null)} 
                    className="flex-1 bg-white border border-slate-200 text-slate-600 font-bold py-5 rounded-2xl active:scale-95 transition-all"
                  >
                    重选
                  </button>
                  <button 
                    onClick={runAnalysis} 
                    className="flex-[2] bg-blue-600 text-white font-bold py-5 rounded-2xl shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
                  >
                    提交实验室
                  </button>
                </div>
              )}
            </div>
          )}

          {state === 'analyzing' && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative mb-10">
                <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <RefreshCw className="text-blue-600 animate-pulse" size={24} />
                </div>
              </div>
              <h3 className="text-lg font-black text-slate-800 mb-2">{loadingMsg}</h3>
              <p className="text-slate-400 text-xs animate-pulse">正在利用闲置的 CPU 思考人生...</p>
            </div>
          )}

          {state === 'result' && report && (
            <div className="animate-in zoom-in-95 duration-500 space-y-6">
              <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 relative">
                {/* 装饰印章 */}
                <div className="absolute top-6 right-6 w-16 h-16 border-4 border-rose-500/20 rounded-full flex items-center justify-center rotate-12 opacity-50 select-none">
                  <div className="text-[10px] font-black text-rose-500/40 text-center uppercase tracking-tighter">Approved<br/>Foot Lab</div>
                </div>

                <div className="bg-slate-900 p-10 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10 pointer-events-none">
                     <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
                  </div>
                  <h2 className="text-2xl font-black text-white mb-3 tracking-tight">{report.title}</h2>
                  <div className="flex justify-center flex-wrap gap-2">
                    {report.personalityTraits.map((t, idx) => (
                      <span key={idx} className="text-[9px] font-bold bg-white/10 text-blue-200 px-2 py-1 rounded-md border border-white/5">
                        TAG_{idx + 1}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-10 space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-blue-600">
                      <AlertCircle size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest">性格深度剖析</span>
                    </div>
                    <ul className="space-y-3">
                      {report.personalityTraits.map((trait, idx) => (
                        <li key={idx} className="text-sm text-slate-600 leading-relaxed font-medium">
                           {trait}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-[10px] text-slate-400 font-bold mb-2 uppercase italic tracking-tighter">辟谣中心：</div>
                    <p className="text-xs text-slate-500 leading-relaxed">{report.memeDebunk}</p>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <blockquote className="text-lg font-handwriting text-slate-800 text-center leading-relaxed">
                      “{report.goldenQuote}”
                    </blockquote>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 transition-all duration-1000" 
                        style={{ width: `${report.compatibilityScore}%` }}
                      ></div>
                    </div>
                    <div className="text-[10px] font-black text-slate-400">适配度 {report.compatibilityScore}%</div>
                  </div>

                  <p className="text-[9px] text-slate-300 text-center leading-tight">
                    {report.disclaimer}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={resetApp} 
                  className="flex-1 bg-white border border-slate-200 py-5 rounded-2xl font-bold text-slate-600 flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <RotateCcw size={18} /> 再来一次
                </button>
                <button 
                  className="flex-1 bg-blue-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
                >
                  <Share2 size={18} /> 分享鉴定
                </button>
              </div>
            </div>
          )}
        </main>

        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
        
        <footer className="w-full text-center py-8 opacity-20 hover:opacity-100 transition-opacity">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center justify-center gap-1">
            <ShieldCheck size={10} /> Powered by AI Curiosity Laboratory
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
