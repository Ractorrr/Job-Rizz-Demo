
import React from 'react';
import { Search, MapPin, Award, CheckCircle, MessageSquare, Star, ChevronDown, Filter } from 'lucide-react';

const CandidateCard = ({ name, role, location, match, skills, experience, salary, status }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all space-y-6 relative group">
    <div className="flex justify-between items-start">
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-slate-100 group-hover:border-indigo-200 transition-all">
          <img src={`https://i.pravatar.cc/150?u=${name}`} alt={name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="text-xl font-black text-slate-800 flex items-center">
            {name} <span className="ml-2 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" title="Active"></span>
          </h3>
          <p className="text-sm font-bold text-indigo-600 uppercase tracking-wide">{role}</p>
          <p className="text-xs text-slate-400 flex items-center mt-1">
            <MapPin size={12} className="mr-1" /> {location}
          </p>
        </div>
      </div>
      <div className="text-right">
        <div className={`text-2xl font-black ${match > 80 ? 'text-emerald-600' : 'text-amber-500'}`}>{match}%</div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Match Score</div>
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      {skills.map((s: any) => (
        <span key={s.name} className="flex items-center bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600">
          {s.name} {s.badge === 'Mastered' ? <CheckCircle size={14} className="ml-1.5 text-amber-500" /> : <Award size={14} className="ml-1.5 text-slate-400" />}
        </span>
      ))}
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-2 border-t border-slate-50">
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Experience</p>
        <p className="text-sm font-bold text-slate-700">{experience}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expected Salary</p>
        <p className="text-sm font-bold text-slate-700">{salary}</p>
      </div>
      <div className="hidden md:block">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Status</p>
        <span className="text-xs font-bold text-emerald-600 flex items-center mt-0.5">
           {status}
        </span>
      </div>
    </div>

    <div className="flex space-x-3 pt-2">
      <button className="flex-1 bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-black text-sm hover:bg-slate-50 transition-all">
        View Profile
      </button>
      <button className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center justify-center">
        <MessageSquare size={18} className="mr-2" /> Message
      </button>
      <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-amber-50 hover:text-amber-500 transition-all">
        <Star size={20} />
      </button>
    </div>
  </div>
);

const MatchedCandidates = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Matched Candidates</h1>
          <p className="text-slate-500">Top picks for your Senior React Developer posting.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={18} className="mr-2" /> Filters
          </button>
          <button className="flex items-center px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            Share List
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {['Role: React Dev', 'Experience: 2-5y', 'Loc: Bangalore', 'Verified Only'].map(filter => (
          <button key={filter} className="bg-white px-4 py-3 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between text-xs font-bold text-slate-700 hover:border-indigo-200 transition-all">
            {filter} <ChevronDown size={14} className="text-slate-400" />
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <CandidateCard 
          name="Rahul Sharma" 
          role="Full Stack Developer" 
          location="Bangalore, IN" 
          match={95} 
          experience="2.5 Years" 
          salary="₹8-12 LPA"
          status="Actively Looking"
          skills={[
            { name: 'React', badge: 'Mastered' },
            { name: 'Node.js', badge: 'Mastered' },
            { name: 'MongoDB', badge: 'Proficient' },
            { name: 'Python', badge: 'Familiar' }
          ]} 
        />
        <CandidateCard 
          name="Priya Patel" 
          role="Frontend Engineer" 
          location="Mumbai, IN (Remote OK)" 
          match={89} 
          experience="4 Years" 
          salary="₹15-20 LPA"
          status="Open to Roles"
          skills={[
            { name: 'React', badge: 'Mastered' },
            { name: 'TypeScript', badge: 'Mastered' },
            { name: 'Tailwind', badge: 'Mastered' },
            { name: 'Figma', badge: 'Familiar' }
          ]} 
        />
        <CandidateCard 
          name="Anand K." 
          role="Senior JS Developer" 
          location="Hyderabad, IN" 
          match={82} 
          experience="6 Years" 
          salary="₹24-30 LPA"
          status="Actively Looking"
          skills={[
            { name: 'React', badge: 'Mastered' },
            { name: 'AWS', badge: 'Mastered' },
            { name: 'Microservices', badge: 'Proficient' }
          ]} 
        />
      </div>
    </div>
  );
};

export default MatchedCandidates;
