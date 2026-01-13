
import React from 'react';
import { Compass, ArrowRight, ArrowLeft, Target, Lightbulb, Users } from 'lucide-react';

const CareerCompass = () => {
  const [step, setStep] = React.useState(1);
  const [interests, setInterests] = React.useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setInterests(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-xl shadow-indigo-100 mb-6">
                <Compass size={32} />
              </div>
              <h2 className="text-3xl font-black text-slate-900">Let's find your path</h2>
              <p className="text-slate-500">Step 1: Tell us about your educational background.</p>
            </div>
            <div className="max-w-xl mx-auto space-y-6 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Highest Qualification</label>
                <select className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none">
                  <option>B.Tech Computer Science</option>
                  <option>Bachelor of Design</option>
                  <option>B.Com / MBA</option>
                  <option>Diploma in Engineering</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Current Status</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Student', 'Fresher', 'Working', 'Career Break'].map(status => (
                    <button key={status} className="px-4 py-3 border border-slate-100 rounded-xl text-sm font-bold text-slate-600 hover:border-indigo-500 hover:bg-indigo-50 transition-all">
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-black text-slate-900">What excites you?</h2>
              <p className="text-slate-500">Step 2: Select activities you naturally enjoy doing.</p>
            </div>
            <div className="max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { id: 'coding', label: '💻 Coding', desc: 'Building apps' },
                { id: 'design', label: '🎨 Design', desc: 'Visual arts' },
                { id: 'data', label: '📊 Data', desc: 'Analysis' },
                { id: 'writing', label: '✍️ Writing', desc: 'Blogs/Docs' },
                { id: 'speaking', label: '🗣️ Speaking', desc: 'Presenting' },
                { id: 'building', label: '🔧 Building', desc: 'Hardware/DIY' },
                { id: 'business', label: '📈 Business', desc: 'Strategy' },
                { id: 'gaming', label: '🎮 Gaming', desc: 'E-sports/Dev' },
                { id: 'social', label: '🤝 Social', desc: 'Help others' }
              ].map(item => (
                <button 
                  key={item.id}
                  onClick={() => toggleInterest(item.id)}
                  className={`p-6 rounded-3xl border-2 transition-all text-center space-y-2 ${
                    interests.includes(item.id) 
                    ? 'border-indigo-600 bg-indigo-50 shadow-lg shadow-indigo-50' 
                    : 'border-slate-100 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="text-2xl">{item.label.split(' ')[0]}</div>
                  <div className="font-bold text-slate-800 text-sm">{item.label.split(' ')[1]}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wide">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-black text-slate-900">Results Are In!</h2>
              <p className="text-slate-500">We've found 3 paths that match your personality perfectly.</p>
            </div>
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <Target size={300} />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Top Recommendation</span>
                      <h3 className="text-4xl font-black mt-4">Product Manager</h3>
                    </div>
                    <div className="bg-white text-indigo-700 w-20 h-20 rounded-full flex flex-col items-center justify-center font-black">
                      <span className="text-2xl">87%</span>
                      <span className="text-[8px] uppercase">Match</span>
                    </div>
                  </div>
                  <div className="max-w-lg text-indigo-100 leading-relaxed font-medium">
                    As a Product Manager, you'll bridge the gap between business goals, user needs, and engineering. Your knack for strategy and communication makes this a natural fit.
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-white/20">
                    <div>
                      <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-wider">Salary (India)</p>
                      <p className="text-lg font-bold">₹12 - 25 LPA</p>
                    </div>
                    <div>
                      <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-wider">Growth Potential</p>
                      <p className="text-lg font-bold">Exponential</p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-wider">Market Demand</p>
                      <p className="text-lg font-bold">Very High</p>
                    </div>
                  </div>
                  <div className="flex space-x-4 pt-4">
                    <button className="bg-white text-indigo-600 px-8 py-3 rounded-2xl font-black hover:bg-indigo-50 transition-all">Start Roadmap</button>
                    <button className="bg-white/20 text-white border border-white/30 px-8 py-3 rounded-2xl font-black hover:bg-white/30 transition-all">Save Result</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-4">
      <div className="mb-12">
        <div className="flex justify-between items-center max-w-md mx-auto relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10"></div>
          {[1, 2, 3].map(i => (
            <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all border-4 ${
              step >= i ? 'bg-indigo-600 text-white border-indigo-100' : 'bg-white text-slate-300 border-slate-50'
            }`}>
              {i}
            </div>
          ))}
        </div>
        <div className="flex justify-between max-w-md mx-auto mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
          <span>Basics</span>
          <span>Interests</span>
          <span>Results</span>
        </div>
      </div>

      {renderStep()}

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-4 z-50">
        {step > 1 && (
          <button 
            onClick={() => setStep(step - 1)}
            className="w-14 h-14 rounded-full bg-white border border-slate-200 shadow-xl flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        {step < 3 && (
          <button 
            onClick={() => setStep(step + 1)}
            className="px-10 py-4 bg-indigo-600 text-white rounded-full font-black text-lg shadow-2xl shadow-indigo-200 flex items-center hover:bg-indigo-700 transition-all active:scale-95"
          >
            {step === 2 ? 'Get My Results' : 'Next Step'} <ArrowRight size={24} className="ml-2" />
          </button>
        )}
      </div>
    </div>
  );
};

export default CareerCompass;
