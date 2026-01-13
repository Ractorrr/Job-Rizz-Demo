
import React from 'react';
import { Bell, Briefcase, CheckCircle, Clock, Star, MessageSquare, ArrowRight, Trash2, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotificationItem = ({ type, title, message, time, isRead, action }: any) => {
  const getIcon = () => {
    switch (type) {
      case 'job': return <Briefcase size={20} className="text-indigo-600" />;
      case 'success': return <CheckCircle size={20} className="text-emerald-600" />;
      case 'alert': return <Star size={20} className="text-amber-600" />;
      case 'message': return <MessageSquare size={20} className="text-blue-600" />;
      default: return <Bell size={20} className="text-slate-600" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'job': return 'bg-indigo-50';
      case 'success': return 'bg-emerald-50';
      case 'alert': return 'bg-amber-50';
      case 'message': return 'bg-blue-50';
      default: return 'bg-slate-50';
    }
  };

  return (
    <div className={`p-5 rounded-2xl border transition-all hover:shadow-md group ${isRead ? 'bg-white border-slate-100' : 'bg-indigo-50/30 border-indigo-100'}`}>
      <div className="flex gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${getBgColor()}`}>
          {getIcon()}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex justify-between items-start">
            <h3 className={`text-sm font-bold ${isRead ? 'text-slate-700' : 'text-slate-900'}`}>{title}</h3>
            <span className="text-xs font-medium text-slate-400 whitespace-nowrap flex items-center">
              <Clock size={12} className="mr-1" /> {time}
            </span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed pr-8">{message}</p>
          {action && (
            <div className="pt-3">
              <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center bg-white px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm hover:shadow-md transition-all">
                {action} <ArrowRight size={14} className="ml-1" />
              </button>
            </div>
          )}
        </div>
        <div className="flex flex-col items-end space-y-2">
           {!isRead && (
             <div className="w-2.5 h-2.5 bg-rose-500 rounded-full"></div>
           )}
           <button className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
             <Trash2 size={16} />
           </button>
        </div>
      </div>
    </div>
  );
};

const Notifications = () => {
  const [filter, setFilter] = React.useState('All');
  
  const notifications = [
    {
      id: 1,
      type: 'job',
      title: 'New Job Match Found',
      message: 'Based on your "React" skill badge, you are a 95% match for Senior Frontend Engineer at TechFlow.',
      time: '2 hours ago',
      isRead: false,
      action: 'View Job Details'
    },
    {
      id: 2,
      type: 'success',
      title: 'Assessment Passed!',
      message: 'Congratulations! You have earned the "Node.js Proficient" badge. This has been added to your profile.',
      time: '5 hours ago',
      isRead: false,
      action: 'View Certificate'
    },
    {
      id: 3,
      type: 'message',
      title: 'New Message from Recruiter',
      message: 'Sarah from CloudSystems wants to schedule a screening call regarding your application.',
      time: '1 day ago',
      isRead: true,
      action: 'Reply to Sarah'
    },
    {
      id: 4,
      type: 'alert',
      title: 'Gig Application Update',
      message: 'Your proposal for "E-commerce UI Redesign" was shortlisted by the client.',
      time: '1 day ago',
      isRead: true,
      action: 'View Proposal'
    },
     {
      id: 5,
      type: 'job',
      title: 'Price Drop Alert',
      message: 'A job you saved, "Product Designer at Y-Combinator", has updated its salary range to ₹25-35 LPA.',
      time: '2 days ago',
      isRead: true,
      action: 'View Update'
    }
  ];

  const filteredNotifications = filter === 'All' 
    ? notifications 
    : notifications.filter(n => {
        if (filter === 'Jobs') return n.type === 'job';
        if (filter === 'Alerts') return n.type === 'alert' || n.type === 'success';
        if (filter === 'Messages') return n.type === 'message';
        return true;
      });

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Notifications</h1>
          <p className="text-slate-500">You have <span className="text-indigo-600 font-bold">2 unread</span> notifications.</p>
        </div>
        <div className="flex space-x-2">
            <button className="text-slate-400 hover:text-indigo-600 p-2.5 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition-all" title="Mark all as read">
                <CheckCircle size={20} />
            </button>
            <Link to="/notifications/settings" className="text-slate-400 hover:text-indigo-600 p-2.5 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition-all" title="Settings">
                <Settings size={20} />
            </Link>
        </div>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2 custom-scrollbar">
        {['All', 'Jobs', 'Alerts', 'Messages'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
              filter === f 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredNotifications.map(n => (
          <NotificationItem key={n.id} {...n} />
        ))}
        {filteredNotifications.length === 0 && (
            <div className="text-center py-12 text-slate-400">
                No notifications found.
            </div>
        )}
      </div>

      <div className="text-center pt-8 border-t border-slate-200/50">
        <button className="text-slate-400 text-sm font-bold hover:text-indigo-600 transition-colors uppercase tracking-wider">
            Load Earlier Notifications
        </button>
      </div>
    </div>
  );
};

export default Notifications;
