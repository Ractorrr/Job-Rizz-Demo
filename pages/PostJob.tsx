
import React from 'react';
import { Send, Eye, MapPin, BadgeCheck, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PostJob = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = React.useState(['React', 'Tailwind CSS']);
  const [skillInput, setSkillInput] = React.useState('');

  const addSkill = (e: any) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Post New Role</h1>
        <p className="text-slate-500">Fill in the details to find your perfect candidate match.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Job Title</label>
              <input 
                type="text" 
                placeholder="e.g., Senior Frontend Engineer" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Department</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none">
                <option>Engineering</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Sales</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700">Job Type</label>
            <div className="flex flex-wrap gap-3">
              {['Full-time', 'Part-time', 'Contract', 'Internship'].map((type) => (
                <label key={type} className="relative flex items-center cursor-pointer">
                  <input type="radio" name="jobtype" className="peer sr-only" />
                  <div className="px-4 py-2 rounded-lg border border-slate-200 peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-700 text-sm font-medium transition-all">
                    {type}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Skills Required</label>
              <div className="flex flex-wrap gap-2 p-2 border border-slate-200 rounded-xl min-h-[50px] bg-slate-50/50">
                {skills.map(skill => (
                  <span key={skill} className="bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center">
                    {skill} <button onClick={() => setSkills(skills.filter(s => s !== skill))} className="ml-2">×</button>
                  </span>
                ))}
                <input 
                  type="text" 
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={addSkill}
                  placeholder="Press enter to add..." 
                  className="flex-1 bg-transparent border-none outline-none text-sm px-2 py-1"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Location</label>
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  <input type="text" placeholder="e.g., Bangalore, India" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none" />
                </div>
                <label className="flex items-center space-x-2 cursor-pointer whitespace-nowrap">
                  <input type="checkbox" className="w-4 h-4 rounded text-indigo-600" />
                  <span className="text-xs font-medium text-slate-600">Remote OK</span>
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700">Salary Range (Annual)</label>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-bold text-slate-600">₹8 LPA</span>
              <input type="range" className="flex-1 accent-indigo-600" min="3" max="50" />
              <span className="text-sm font-bold text-slate-600">₹24 LPA</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Job Description</label>
            <textarea 
              rows={5} 
              className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
              placeholder="Outline responsibilities, requirements, and perks..."
            ></textarea>
          </div>

          <div className="p-4 bg-indigo-50 rounded-xl flex items-start space-x-3">
            <div className="mt-1">
              <input type="checkbox" className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500" />
            </div>
            <div>
              <p className="text-sm font-bold text-indigo-900 flex items-center">
                <BadgeCheck size={16} className="mr-1" /> Only show candidates with verified skills
              </p>
              <p className="text-xs text-indigo-700 mt-1">This ensures you only see high-intent candidates who have passed our assessments.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-8 flex flex-col sm:flex-row gap-4 justify-between items-center border-t border-slate-100">
          <div className="text-slate-500 text-sm">
            <span className="font-bold text-indigo-600">~234</span> potential candidates matched based on these criteria.
          </div>
          <div className="flex space-x-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center px-6 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-white transition-all">
              <Eye size={20} className="mr-2" /> Preview
            </button>
            <button 
              onClick={() => navigate('/company/dashboard')}
              className="flex-1 sm:flex-none flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
            >
              <Send size={20} className="mr-2" /> Post Job
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
