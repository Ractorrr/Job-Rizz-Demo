
import React from 'react';
import { Briefcase, Wallet, Filter, Search, ShieldCheck, Zap, ArrowRight, Bookmark, Star } from 'lucide-react';

const GigCard = ({ title, company, budget, duration, match, skills }: any) => (
  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
    <div className="flex justify-between items-start mb-6">
      <div className="space-y-1">
        <div className="flex items-center space-x-2">
          <h3 className="text-xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{title}</h3>
          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">{match}% Match</span>
        </div>
        <div className="flex items-center text-slate-500 text-sm font-medium">
          <div className="w-5 h-5 bg-slate-100 rounded-full mr-2"></div>
          {company} <ShieldCheck size={14} className="ml-1 text-blue-500" />
        </div>
      </div>
      <button className="text-slate-300 hover:text-indigo-600 transition-colors">
        <Bookmark size={24} />
      </button>
    </div>

    <div className="grid grid-cols-2 gap-4 mb-6">
      <div className="p-4 bg-slate-50 rounded-2xl">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Budget</p>
        <p className="text-lg font-black text-slate-800">{budget}</p>
      </div>
      <div className="p-4 bg-slate-50 rounded-2xl">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</p>
        <p className="text-lg font-black text-slate-800">{duration}</p>
      </div>
    </div>

    <div className="flex flex-wrap gap-2 mb-8">
      {skills.map((s: string) => (
        <span key={s} className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-xs font-bold text-slate-600 flex items-center">
          {s} <Zap size={10} className="ml-1 text-amber-500" />
        </span>
      ))}
    </div>

    <div className="flex space-x-3">
      <button className="flex-1 bg-indigo-600 text-white px-6 py-4 rounded-2xl font-black flex items-center justify-center shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
        Apply Now <ArrowRight size={20} className="ml-2" />
      </button>
      <button className="px-6 py-4 bg-slate-50 text-slate-700 rounded-2xl font-black hover:bg-slate-100 transition-all">
        Details
      </button>
    </div>
  </div>
);

const GigMarketplace = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-900 rounded-[2.5rem] p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-100 text-xs font-black uppercase tracking-widest">
            <Star size={14} className="mr-2 text-amber-400 fill-amber-400" /> Beta Feature
          </div>
          <h1 className="text-5xl font-black leading-tight tracking-tight">Earn while you search.</h1>
          <p className="text-xl text-indigo-200 font-medium leading-relaxed">Exclusive high-paying freelance gigs for vetted JobRizz professionals.</p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <div className="flex-1 bg-white rounded-2xl p-1.5 flex items-center shadow-2xl">
              <Search className="text-slate-400 ml-3" size={24} />
              <input type="text" placeholder="Search gigs..." className="flex-1 bg-transparent px-3 py-3 text-slate-800 outline-none font-medium" />
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <aside className="lg:w-72 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-lg font-black text-slate-800 flex items-center">
              <Filter size={20} className="mr-2 text-indigo-600" /> Filters
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Category</label>
                <select className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold text-slate-700 outline-none">
                  <option>Development</option>
                  <option>Design</option>
                  <option>Content</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Budget</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 rounded-lg text-indigo-600 border-slate-200" />
                    <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">₹5k - ₹15k</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 rounded-lg text-indigo-600 border-slate-200" defaultChecked />
                    <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">₹15k - ₹50k</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <Wallet size={24} />
              </div>
              <h3 className="font-black text-xl">Earnings</h3>
            </div>
            <div className="space-y-1">
              <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest">Total Earned</p>
              <p className="text-3xl font-black">₹1,42,500</p>
            </div>
            <button className="w-full bg-white text-indigo-600 py-3 rounded-2xl font-black text-sm hover:bg-indigo-50 transition-all">Withdraw Funds</button>
          </div>
        </aside>

        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-800">Recommended For You</h2>
            <div className="text-slate-400 text-sm font-bold">Showing 42 available gigs</div>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <GigCard 
              title="React Landing Page" 
              company="PayMate" 
              budget="₹8,000 - ₹12,000" 
              duration="1 week" 
              match={94} 
              skills={['React', 'Tailwind CSS']} 
            />
            <GigCard 
              title="UI/UX Design - Mobile App" 
              company="HealthTrack" 
              budget="₹15,000 - ₹20,000" 
              duration="2 weeks" 
              match={78} 
              skills={['Figma', 'Prototyping']} 
            />
            <GigCard 
              title="Python Data Scraper" 
              company="Analytica" 
              budget="₹10,000 - ₹15,000" 
              duration="3 days" 
              match={65} 
              skills={['Python', 'Selenium']} 
            />
            <GigCard 
              title="Blog Content Strategy" 
              company="TechCrunch IN" 
              budget="₹2,000/art" 
              duration="Ongoing" 
              match={88} 
              skills={['Writing', 'SEO']} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GigMarketplace;
