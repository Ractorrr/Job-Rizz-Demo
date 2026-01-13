
import React from 'react';
import { Award, Star, Search, Clock, PlayCircle, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SkillCard = ({ name, level, score, date, logo }: any) => {
  const badgeColors: any = {
    'Mastered': 'bg-amber-100 text-amber-700 border-amber-200',
    'Proficient': 'bg-slate-100 text-slate-700 border-slate-200',
    'Familiar': 'bg-orange-50 text-orange-700 border-orange-100'
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform">
          <img src={`https://logo.clearbit.com/${name.toLowerCase()}.com`} className="w-10 h-10 object-contain grayscale group-hover:grayscale-0 transition-all" onError={(e: any) => e.target.src = 'https://via.placeholder.com/40'} />
        </div>
        <div>
          <h3 className="font-bold text-slate-800">{name}</h3>
          <div className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${badgeColors[level]}`}>
            <Award size={12} className="mr-1" /> {level}
          </div>
        </div>
        <div className="w-full space-y-2 pt-2">
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
            <span>Score: {score}%</span>
            <span>{date}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full ${level === 'Mastered' ? 'bg-amber-400' : 'bg-indigo-400'}`} style={{ width: `${score}%` }}></div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 w-full pt-2">
          <button className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 py-2 rounded-lg transition-colors">Retake</button>
          <button className="text-xs font-bold text-slate-600 hover:bg-slate-100 py-2 rounded-lg transition-colors">View Certificate</button>
        </div>
      </div>
    </div>
  );
};

const AssessmentCard = ({ name, duration, difficulty, questions }: any) => {
  const navigate = useNavigate();
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center justify-between hover:border-indigo-200 transition-all">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center">
          <img src={`https://logo.clearbit.com/${name.toLowerCase()}.com`} className="w-7 h-7 object-contain" onError={(e: any) => e.target.src = 'https://via.placeholder.com/30'} />
        </div>
        <div>
          <h4 className="font-bold text-slate-800">{name}</h4>
          <div className="flex items-center space-x-3 mt-1 text-slate-400 text-xs">
            <span className="flex items-center"><Clock size={12} className="mr-1" /> {duration}</span>
            <span className="flex items-center"><Award size={12} className="mr-1" /> {difficulty}</span>
          </div>
        </div>
      </div>
      <button 
        onClick={() => navigate(`/skills/assess/${name.toLowerCase()}`)}
        className="flex items-center bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all"
      >
        <PlayCircle size={16} className="mr-2" /> Start
      </button>
    </div>
  );
};

const SkillsDashboard = () => {
  return (
    <div className="space-y-10 max-w-6xl mx-auto animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Verified Skills</h1>
          <p className="text-slate-500">Stand out from the crowd with proof of your expertise.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
          <Search size={18} className="text-slate-400" />
          <input type="text" placeholder="Search assessments..." className="outline-none bg-transparent text-sm w-48" />
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <ShieldCheck className="mr-2 text-indigo-600" /> My Badges
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCard name="React" level="Mastered" score={92} date="12 Jan 2025" />
          <SkillCard name="Node.js" level="Proficient" score={78} date="05 Jan 2025" />
          <SkillCard name="Python" level="Familiar" score={54} date="28 Dec 2024" />
          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-slate-400 hover:bg-white hover:border-indigo-300 transition-all cursor-pointer">
            <PlusCircle size={32} className="mb-2" />
            <span className="font-bold text-sm">Add New Skill</span>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-lg font-bold text-slate-800">Available Assessments</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AssessmentCard name="JavaScript" duration="45 mins" difficulty="Intermediate" questions={30} />
          <AssessmentCard name="TypeScript" duration="30 mins" difficulty="Advanced" questions={20} />
          <AssessmentCard name="MongoDB" duration="25 mins" difficulty="Beginner" questions={25} />
          <AssessmentCard name="Figma" duration="40 mins" difficulty="Intermediate" questions={15} />
          <AssessmentCard name="AWS" duration="60 mins" difficulty="Advanced" questions={40} />
          <AssessmentCard name="Docker" duration="35 mins" difficulty="Intermediate" questions={25} />
        </div>
      </section>
    </div>
  );
};

const PlusCircle = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

export default SkillsDashboard;
