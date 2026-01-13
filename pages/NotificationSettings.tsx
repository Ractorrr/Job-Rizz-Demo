
import React from 'react';
import { MapPin, Bell, Smartphone, Mail, MessageSquare, Clock, Save, Map } from 'lucide-react';

const Toggle = ({ active, onClick }: { active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${active ? 'bg-indigo-600' : 'bg-slate-200'}`}
  >
    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${active ? 'translate-x-7' : 'translate-x-1'}`}></div>
  </button>
);

const NotificationSettings = () => {
  const [channels, setChannels] = React.useState({ push: true, email: true, whatsapp: false, sms: false });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Job Alert Settings</h1>
          <p className="text-slate-500">Customize how and when you want to be notified of new opportunities.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
          <Save size={20} className="mr-2" /> Save Preferences
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <MapPin size={20} className="mr-2 text-indigo-600" /> Location Preferences
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Primary Location</label>
              <div className="flex items-center space-x-2">
                <input type="text" value="Bangalore, Karnataka" disabled className="flex-1 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100 font-medium text-slate-600" />
                <button className="text-indigo-600 text-sm font-bold hover:underline">Change</button>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Search Radius</label>
              <div className="flex flex-wrap gap-2">
                {['5 km', '10 km', '25 km', '50 km', 'Any'].map(r => (
                  <button key={r} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    r === '25 km' ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}>{r}</button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-indigo-50/50 rounded-2xl border border-indigo-50">
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-800">Include Remote Jobs</p>
                <p className="text-[10px] text-slate-500">Show high-quality remote opportunities</p>
              </div>
              <Toggle active={true} onClick={() => {}} />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <Bell size={20} className="mr-2 text-indigo-600" /> Notification Channels
          </h2>
          <div className="space-y-4">
            {[
              { id: 'push', icon: Smartphone, label: 'Push Notifications', color: 'text-blue-500' },
              { id: 'email', icon: Mail, label: 'Email Alerts', color: 'text-indigo-500' },
              { id: 'whatsapp', icon: MessageSquare, label: 'WhatsApp', color: 'text-emerald-500' },
              { id: 'sms', icon: Smartphone, label: 'SMS Alerts', color: 'text-orange-500' }
            ].map(channel => (
              <div key={channel.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-opacity-10 ${channel.color.replace('text', 'bg')}`}>
                    <channel.icon size={18} className={channel.color} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{channel.label}</span>
                </div>
                <Toggle 
                  active={(channels as any)[channel.id]} 
                  onClick={() => setChannels({...channels, [channel.id]: !(channels as any)[channel.id]})} 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 md:col-span-2">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <Clock size={20} className="mr-2 text-indigo-600" /> Quiet Hours
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1 space-y-2 w-full">
              <label className="text-xs font-bold text-slate-400 uppercase">Don't notify between</label>
              <div className="flex items-center space-x-4">
                <input type="time" defaultValue="22:00" className="flex-1 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100 outline-none" />
                <span className="font-bold text-slate-400">—</span>
                <input type="time" defaultValue="07:00" className="flex-1 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100 outline-none" />
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 max-w-sm">
              <p className="text-xs text-amber-800 leading-relaxed font-medium">Notifications during these hours will be queued and sent after your end time.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
