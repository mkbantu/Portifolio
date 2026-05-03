import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HomeIcon,
  UserIcon,
  CodeBracketIcon,
  FolderIcon,
  EnvelopeIcon,
  BriefcaseIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import HeroEditor from './sections/HeroEditor';
import AboutEditor from './sections/AboutEditor';
import SkillsEditor from './sections/SkillsEditor';
import ProjectsEditor from './sections/ProjectsEditor';
import ExperienceEditor from './sections/ExperienceEditor';
import MessagesView from './sections/MessagesView';
import SettingsEditor from './sections/SettingsEditor';

const navItems = [
  { key: 'overview', label: 'Overview', icon: HomeIcon },
  { key: 'hero', label: 'Hero', icon: UserIcon },
  { key: 'about', label: 'About', icon: UserIcon },
  { key: 'experience', label: 'Experience', icon: BriefcaseIcon },
  { key: 'skills', label: 'Skills', icon: CodeBracketIcon },
  { key: 'projects', label: 'Projects', icon: FolderIcon },
  { key: 'messages', label: 'Messages', icon: EnvelopeIcon },
  { key: 'settings', label: 'Settings', icon: Cog6ToothIcon }
];

function StatCard({ label, value, color }) {
  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
      <p className={`text-4xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('overview');
  const [content, setContent] = useState(null);
  const [projects, setProjects] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [contentRes, projectsRes, messagesRes] = await Promise.all([
        api.get('/content'),
        api.get('/projects'),
        api.get('/contact')
      ]);
      setContent(contentRes.data);
      setProjects(projectsRes.data);
      setUnreadCount(messagesRes.data.filter((m) => !m.read).length);
    } catch (err) {
      toast.error('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    navigate('/admin', { replace: true });
  };

  const handleNavClick = (key) => {
    setActiveSection(key);
    setSidebarOpen(false);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }

    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <StatCard label="Total Projects" value={projects.length} color="text-blue" />
              <StatCard label="Unread Messages" value={unreadCount} color="text-yellow-400" />
              <StatCard label="Skills" value={content?.skills?.length || 0} color="text-green-400" />
            </div>
            <div className="bg-dark-card border border-dark-border rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3">Quick Actions</h3>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setActiveSection('hero')} className="btn-secondary text-sm py-2">
                  Edit Hero
                </button>
                <button onClick={() => setActiveSection('projects')} className="btn-secondary text-sm py-2">
                  Manage Projects
                </button>
                <button onClick={() => setActiveSection('messages')} className="btn-secondary text-sm py-2">
                  View Messages {unreadCount > 0 && `(${unreadCount})`}
                </button>
                <a href="/" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2">
                  View Portfolio
                </a>
              </div>
            </div>
          </div>
        );
      case 'hero':
        return (
          <HeroEditor
            content={content}
            onUpdate={(updated) => setContent(updated)}
          />
        );
      case 'about':
        return (
          <AboutEditor
            content={content}
            onUpdate={(updated) => setContent(updated)}
          />
        );
      case 'experience':
        return <ExperienceEditor />;
      case 'skills':
        return (
          <SkillsEditor
            content={content}
            onUpdate={(updated) => setContent(updated)}
          />
        );
      case 'projects':
        return (
          <ProjectsEditor
            projects={projects}
            onProjectsChange={(updated) => setProjects(updated)}
          />
        );
      case 'messages':
        return <MessagesView />;
      case 'settings':
        return <SettingsEditor />;
      default:
        return null;
    }
  };

  const Sidebar = ({ mobile }) => (
    <aside
      className={`${
        mobile
          ? 'fixed inset-y-0 left-0 z-50 w-64 bg-dark-card border-r border-dark-border transform transition-transform duration-200'
          : 'hidden lg:flex flex-col w-64 bg-dark-card border-r border-dark-border min-h-screen sticky top-0'
      } ${mobile && sidebarOpen ? 'translate-x-0' : mobile ? '-translate-x-full' : ''} flex flex-col`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-dark-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue rounded-lg flex items-center justify-center text-white font-bold text-sm">
            MK
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Admin Panel</p>
            <p className="text-gray-500 text-xs">mkbantu</p>
          </div>
        </div>
        {mobile && (
          <button onClick={() => setSidebarOpen(false)} className="text-gray-500 hover:text-white">
            <XMarkIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => handleNavClick(key)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeSection === key
                ? 'bg-blue text-white'
                : 'text-gray-400 hover:text-white hover:bg-dark'
            }`}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {label}
            {key === 'messages' && unreadCount > 0 && (
              <span className="ml-auto bg-blue text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-dark-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Desktop Sidebar */}
      <Sidebar mobile={false} />

      {/* Mobile Sidebar */}
      <Sidebar mobile={true} />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar (mobile) */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-4 bg-dark-card border-b border-dark-border sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-400 hover:text-white"
          >
            <Bars3Icon className="w-6 h-6" />
          </button>
          <span className="text-white font-semibold capitalize">
            {navItems.find((n) => n.key === activeSection)?.label || 'Dashboard'}
          </span>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
