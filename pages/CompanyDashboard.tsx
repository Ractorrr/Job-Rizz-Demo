
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Users, CheckCircle, Clock, ArrowUpRight, ChevronRight, Briefcase, Bell, Search, Filter } from 'lucide-react';

const StatCard = ({ icon: Icon, value, label, trend, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl bg-opacity-10 ${color} group-hover:bg-opacity-20 transition-all`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      {trend && (
        <span className="flex items-center text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
          <ArrowUpRight size={14} className="mr-1" /> {trend}
        </span>
      )}
    </div>
    <h3 className="text-2xl font-black text-slate-800 tracking-tight">{value}</h3>
    <p className="text-slate-500 text-sm font-medium">{label}</p>
  </div>
);

const ActivityItem = ({ user, action, target, time, avatar }: any) => (
  <div className="flex items-start space-x-3 p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
    <img src={avatar} alt={user} className="w-8 h-8 rounded-full border border-slate-200" />
    <div className="flex-1 min-w-0">
      <p className="text-sm text-slate-800">
        <span className="font-bold">{user}</span> <span className="text-slate-500">{action}</span> <span className="font-medium text-indigo-600 truncate">{target}</span>
      </p>
      <p className="text-xs text-slate-400 mt-0.5">{time}</p>
    </div>
  </div>
);

const CompanyDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Active');

  const jobs = [
    { id: 1, title: "Senior React Developer", type: "Full-time", dept: "Engineering", status: "Active", matches: 142, applicants: 324, posted: "2d ago" },
    { id: 2, title: "Product Designer", type: "Full-time", dept: "Design", status: "Active", matches: 84, applicants: 156, posted: "5d ago" },
    { id: 3, title: "Backend Engineer (Go)", type: "Contract", dept: "Engineering", status: "Reviewing", matches: 216, applicants: 89, posted: "1w ago" },
    { id: 4, title: "Marketing Manager", type: "Full-time", dept: "Marketing", status: "Draft", matches: 0, applicants: 0, posted: "Just now" },
    { id: 5, title: "DevOps Engineer", type: "Full-time", dept: "Engineering", status: "Closed", matches: 45, applicants: 210, posted: "2w ago" },
    { id: 6, title: "Content Strategist", type: "Part-time", dept: "Marketing", status: "Active", matches: 28, applicants: 64, posted: "3d ago" },
  ];

  const activities = [
    { id: 1, user: "Sarah Jenkins", action: "applied for", target: "Senior React Developer", time: "2 mins ago", avatar: "https://i.pravatar.cc/150?u=1" },
    { id: 2, user: "Mike Chen", action: "completed assessment", target: "Frontend Skills", time: "15 mins ago", avatar: "https://i.pravatar.cc/150?u=2" },
    { id: 3, user: "Alex Morgan", action: "accepted offer", target: "Product Designer", time: "2 hours ago", avatar: "https://i.pravatar.cc/150?u=3" },
    { id: 4, user: "System", action: "alert:", target: "New 5-star match found", time: "5 hours ago", avatar: "https://ui-avatars.com/api/?name=System&background=6366f1&color=fff" },
  ];

  const filteredJobs = activeTab === 'All' 
    ? jobs 
    : jobs.filter(j => j.status === activeTab || (activeTab === 'Active' && j.status === 'Reviewing'));

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 font-medium">Welcome back, John. You have <span className="text-indigo-600 font-bold">12 new applicants</span> today.</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-white text-slate-600 px-4 py-2.5 rounded-xl font-bold border border-slate-200 hover:bg-slate-50 transition-all flex items-center">
             <Search size={18} className="mr-2" /> Search
          </button>
          <button 
            onClick={() => navigate('/company/post-job')}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-indigo-200 shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center"
          >
            <ClipboardList size={20} className="mr-2" />
            Post New Role
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={ClipboardList} value="12" label="Active Jobs" trend="+3 new" color="bg-blue-500" />
        <StatCard icon={Users} value="847" label="Total Candidates" trend="+12% vs last week" color="bg-indigo-500" />
        <StatCard icon={CheckCircle} value="23" label="Hired YTD" trend="+8%" color="bg-emerald-500" />
        <StatCard icon={Clock} value="14d" label="Avg. Time to Hire" color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <h2 className="text-lg font-bold text-slate-800">Job Postings</h2>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  {['Active', 'Draft', 'Closed'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                        activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <button className="text-indigo-600 text-sm font-bold hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">
                View All Posts
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-wider">
                    <th className="px-6 py-4">Role / Department</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Candidates</th>
                    <th className="px-6 py-4 text-right">Posted</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredJobs.map((row) => (
                    <tr 
                      key={row.id} 
                      onClick={() => navigate('/company/candidates')}
                      className="group hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">{row.title}</div>
                        <div className="text-xs text-slate-400 font-medium">{row.dept} • {row.type}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                          row.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                          row.status === 'Reviewing' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                          row.status === 'Draft' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                          'bg-slate-50 text-slate-400 border-slate-100'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                            row.status === 'Active' ? 'bg-emerald-500' : 
                            row.status === 'Reviewing' ? 'bg-amber-500' :
                            'bg-slate-400'
                          }`}></span>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                              <img key={i} src={`https://i.pravatar.cc/100?u=${row.id}${i}`} className="w-6 h-6 rounded-full border-2 border-white" alt="" />
                            ))}
                          </div>
                          <div className="text-xs font-bold text-slate-600">
                            {row.applicants} <span className="text-slate-400 font-normal">applicants</span>
                          </div>
                        </div>
                        <div className="w-24 h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
                          <div className="h-full bg-indigo-500" style={{ width: `${Math.min((row.matches / 200) * 100, 100)}%` }}></div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-xs font-bold text-slate-400">
                        {row.posted}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                          <ChevronRight size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredJobs.length === 0 && (
                <div className="p-12 text-center text-slate-400">
                  <p>No jobs found in this category.</p>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-slate-50 bg-slate-50/30 flex justify-center">
               <button className="text-xs font-bold text-slate-500 hover:text-indigo-600 uppercase tracking-wider">Show All Activity</button>
            </div>
          </div>
        </div>

        {/* Sidebar Area */}
        <div className="space-y-6">
          
          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button 
                onClick={() => navigate('/company/candidates')}
                className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all text-slate-700 group"
              >
                <div className="flex items-center">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg mr-3 group-hover:scale-110 transition-transform">
                    <Users size={18} />
                  </div>
                  <span className="text-sm font-bold">Browse Candidates</span>
                </div>
                <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400" />
              </button>

              <button 
                onClick={() => navigate('/gigs')}
                className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all text-slate-700 group"
              >
                <div className="flex items-center">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg mr-3 group-hover:scale-110 transition-transform">
                    <Briefcase size={18} />
                  </div>
                  <span className="text-sm font-bold">Post Freelance Gig</span>
                </div>
                <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400" />
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all text-slate-700 group">
                <div className="flex items-center">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-lg mr-3 group-hover:scale-110 transition-transform">
                    <Bell size={18} />
                  </div>
                  <span className="text-sm font-bold">Notifications</span>
                </div>
                <div className="flex items-center">
                   <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mr-2">3</span>
                   <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400" />
                </div>
              </button>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-slate-800">Recent Activity</h2>
              <button className="text-slate-400 hover:text-indigo-600">
                <Filter size={16} />
              </button>
            </div>
            <div className="space-y-1">
              {activities.map(activity => (
                <ActivityItem key={activity.id} {...activity} />
              ))}
            </div>
          </div>

          {/* Hiring Tip */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-3xl shadow-lg shadow-indigo-200 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            <h3 className="text-lg font-black mb-2 relative z-10">Pro Tip 💡</h3>
            <p className="text-indigo-100 text-sm mb-4 leading-relaxed font-medium relative z-10">
              Candidates who complete skill assessments are <span className="text-white font-bold underline decoration-indigo-400">3x more likely</span> to perform well in technical interviews.
            </p>
            <button className="bg-white text-indigo-700 px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-indigo-50 transition-all w-full relative z-10">
              Filter by Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;
