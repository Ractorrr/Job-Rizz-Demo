
import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  GraduationCap, 
  FileText, 
  Compass, 
  Bell, 
  Wallet,
  Menu,
  X,
  Plus
} from 'lucide-react';

// Pages
import CompanyDashboard from './pages/CompanyDashboard';
import PostJob from './pages/PostJob';
import MatchedCandidates from './pages/MatchedCandidates';
import SkillsDashboard from './pages/SkillsDashboard';
import AssessmentInterface from './pages/AssessmentInterface';
import ResumeAnalyze from './pages/ResumeAnalyze';
import CareerCompass from './pages/CareerCompass';
import NotificationSettings from './pages/NotificationSettings';
import Notifications from './pages/Notifications';
import GigMarketplace from './pages/GigMarketplace';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link 
    to={to} 
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-2">J</div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">JobRizz</span>
            </Link>
            <div className="hidden md:ml-8 md:flex md:space-x-4">
              <Link to="/company/dashboard" className="text-slate-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">For Companies</Link>
              <Link to="/skills" className="text-slate-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">My Skills</Link>
              <Link to="/gigs" className="text-slate-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">Gigs</Link>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/notifications" className="p-2 text-slate-500 hover:text-indigo-600 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Link>
            <div className="flex items-center space-x-2 border-l pl-4 border-slate-200">
              <img src="https://picsum.photos/seed/user/32/32" className="w-8 h-8 rounded-full border border-slate-200" alt="Profile" />
              <span className="text-sm font-medium text-slate-700">John Doe</span>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-2">
          <Link to="/company/dashboard" className="block px-4 py-2 text-slate-600" onClick={() => setIsOpen(false)}>For Companies</Link>
          <Link to="/skills" className="block px-4 py-2 text-slate-600" onClick={() => setIsOpen(false)}>My Skills</Link>
          <Link to="/gigs" className="block px-4 py-2 text-slate-600" onClick={() => setIsOpen(false)}>Gigs</Link>
        </div>
      )}
    </nav>
  );
};

export default function App() {
  const location = useLocation();
  const isB2B = location.pathname.startsWith('/company');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 border-r border-slate-200 p-6 space-y-2 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto">
          <div className="mb-8">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Enterprise</p>
            <SidebarItem to="/company/dashboard" icon={LayoutDashboard} label="Dashboard" active={location.pathname === '/company/dashboard'} />
            <SidebarItem to="/company/post-job" icon={Plus} label="Post Job" active={location.pathname === '/company/post-job'} />
            <SidebarItem to="/company/candidates" icon={Users} label="Candidates" active={location.pathname === '/company/candidates'} />
          </div>
          <div className="mb-8">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Professional</p>
            <SidebarItem to="/skills" icon={GraduationCap} label="Assessments" active={location.pathname === '/skills'} />
            <SidebarItem to="/resume/analyze" icon={FileText} label="Resume AI" active={location.pathname === '/resume/analyze'} />
            <SidebarItem to="/career-compass" icon={Compass} label="Career Compass" active={location.pathname === '/career-compass'} />
            <SidebarItem to="/gigs" icon={Briefcase} label="Gig Market" active={location.pathname === '/gigs'} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Preferences</p>
            <SidebarItem to="/notifications" icon={Bell} label="Alerts" active={location.pathname === '/notifications'} />
            <SidebarItem to="/gigs/my-gigs" icon={Wallet} label="Earnings" active={location.pathname === '/gigs/my-gigs'} />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 bg-slate-50/50 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<CompanyDashboard />} />
            <Route path="/company/dashboard" element={<CompanyDashboard />} />
            <Route path="/company/post-job" element={<PostJob />} />
            <Route path="/company/candidates" element={<MatchedCandidates />} />
            <Route path="/skills" element={<SkillsDashboard />} />
            <Route path="/skills/assess/:skillId" element={<AssessmentInterface />} />
            <Route path="/resume/analyze" element={<ResumeAnalyze />} />
            <Route path="/career-compass" element={<CareerCompass />} />
            <Route path="/notifications/settings" element={<NotificationSettings />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/gigs" element={<GigMarketplace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
