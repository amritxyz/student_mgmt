import { useState } from 'react';
import { Menu, LayoutDashboard, Users, UserCheck, BarChart3, Settings, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { UseAuth } from '../../context/AuthContext.jsx';

export default function AdminNavbar() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeItem, setActiveItem] = useState('dashboard');

  const navigate = useNavigate();
  const location = useLocation();

  const { logout } = UseAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, link: "/dashboard" },
    { id: 'students', label: 'Students', icon: Users, link: "/students" },
    { id: 'teachers', label: 'Teachers', icon: UserCheck, link: "/teachers" },
    { id: 'reports', label: 'Reports', icon: BarChart3, link: "/reports" },
    { id: 'settings', label: 'Settings', icon: Settings, link: "/settings" },
  ];
  return (
    <>
      <aside
        className={`${isOpen ? 'w-64' : 'w-20'
          } bg-slate-900 text-white transition-all duration-300 ease-in-out flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          {isOpen && <h1 className="text-xl font-bold">SMS</h1>}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveItem(item.id); navigate(`/${item.id}`, { replace: true }) }}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.link
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
              >
                <Icon size={20} />
                {isOpen && <span className="font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            <LogOut size={20} />
            {isOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside >
    </>
  );
}
