
import React from 'react';
import { FileText, Upload, Check, Zap, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

const ResumeAnalyze = () => {
  const [file, setFile] = React.useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [results, setResults] = React.useState<any>(null);

  const handleUpload = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResults({
        profile: {
          name: "Rahul Sharma",
          experience: "2.5 years",
          education: "B.Tech CSE, XYZ University",
          skills: ["React", "Node.js", "Python", "MongoDB", "Git", "AWS"]
        },
        roles: [
          { title: "Full Stack Developer", match: 92, have: ["React", "Node.js", "MongoDB"], missing: ["TypeScript", "Docker", "CI/CD"], demand: "High", salary: "₹8-15 LPA" },
          { title: "Frontend Developer", match: 87, have: ["React", "JavaScript", "Git"], missing: ["Next.js", "Testing"], demand: "Very High", salary: "₹6-12 LPA" },
        ]
      });
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Discover Your Next Career Move</h1>
        <p className="text-slate-500 text-lg">Upload your resume and let JobRizz AI find your best-fit roles & skill gaps.</p>
      </div>

      {!results ? (
        <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-200 shadow-sm hover:border-indigo-400 hover:bg-indigo-50/10 transition-all text-center space-y-6">
          <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto text-indigo-600">
            <Upload size={40} />
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-slate-800">Drag & Drop your Resume</p>
            <p className="text-slate-400">or click to browse your files (PDF, DOCX max 5MB)</p>
          </div>
          {file ? (
            <div className="bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl border border-emerald-100 inline-flex items-center">
              <Check size={18} className="mr-2" /> {file.name} (234 KB)
              <button onClick={() => setFile(null)} className="ml-4 text-emerald-400 hover:text-emerald-600">✕</button>
            </div>
          ) : (
            <input 
              type="file" 
              className="hidden" 
              id="resumeInput" 
              onChange={(e: any) => setFile(e.target.files[0])} 
            />
          )}
          <div className="pt-4">
            <button 
              disabled={!file || isAnalyzing}
              onClick={handleUpload}
              className={`px-10 py-4 rounded-2xl font-black text-lg shadow-xl transition-all flex items-center justify-center mx-auto ${
                !file ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white shadow-indigo-200 hover:scale-105 active:scale-95'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="animate-pulse mr-2" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <Zap size={20} className="mr-2" />
                  Analyze Resume
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-24">
              <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                <ShieldCheck size={20} className="mr-2 text-indigo-600" /> Extracted Profile
              </h2>
              <div className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Full Name</p>
                  <p className="text-sm font-bold text-slate-700">{results.profile.name}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Experience</p>
                  <p className="text-sm font-bold text-slate-700">{results.profile.experience}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Skills Detected</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {results.profile.skills.map((s: any) => (
                      <span key={s} className="bg-white border border-slate-200 px-2 py-0.5 rounded text-[10px] font-bold text-slate-600">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Best-Fit Roles For You</h2>
            {results.roles.map((role: any, idx: number) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all space-y-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 bg-indigo-50 text-indigo-700 font-black text-xl px-6 rounded-bl-3xl">
                  {role.match}% Match
                </div>
                <div className="space-y-1">
                  <p className="text-indigo-600 font-bold text-sm"># {idx + 1} Best Fit</p>
                  <h3 className="text-2xl font-black text-slate-800">{role.title}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase">What You Have</p>
                    <div className="space-y-2">
                      {role.have.map((s: any) => (
                        <div key={s} className="flex items-center text-sm font-medium text-slate-700">
                          <Check size={16} className="text-emerald-500 mr-2" /> {s}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase">Missing Skills</p>
                    <div className="space-y-2">
                      {role.missing.map((s: any) => (
                        <div key={s} className="flex items-center text-sm font-medium text-rose-500">
                          <span className="w-4 h-4 rounded-full bg-rose-50 flex items-center justify-center mr-2 text-[10px]">✕</span> {s}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-50">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Salary Range</p>
                    <p className="text-sm font-bold text-slate-700">{role.salary}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Market Demand</p>
                    <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{role.demand}</span>
                  </div>
                </div>

                <div className="flex space-x-3 pt-2">
                  <button className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-indigo-700 transition-all">
                    Find Jobs <ArrowRight size={18} className="ml-2" />
                  </button>
                  <button className="flex-1 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all">
                    View Roadmap
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyze;
