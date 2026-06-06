import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
    { name: 'Job Search', href: '/jobs', icon: 'search' },
    { name: 'Resume Studio', href: '/resume', icon: 'edit_note' },
    { name: 'Cover Letters', href: '/cover-letter', icon: 'edit_document' },
    { name: 'Tracker', href: '/applications', icon: 'assignment_turned_in' },
    { name: 'Interview Coach', href: '/interview', icon: 'psychology' },
    { name: 'Skill Gap', href: '/skills', icon: 'query_stats' },
  ];

  return (
    <aside className="hidden md:flex flex-col h-[calc(100vh-64px)] w-64 p-4 gap-2 border-r border-outline-variant bg-surface-container sticky top-16 z-30 transition-colors duration-300">
      <div className="mb-6 px-4">
        <h2 className="font-headline-sm text-headline-sm font-black text-primary">Job Dhundo</h2>
        <p className="text-on-surface-variant font-label-md text-label-md">AI Career Agent</p>
      </div>

      <nav className="flex-1 flex flex-col gap-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center gap-4 px-4 py-2.5 rounded-lg cursor-pointer active:scale-95 duration-200 transition-all ${
                isActive
                  ? 'bg-primary-container text-on-primary-container font-medium shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
              }`}
            >
              <span 
                className="material-symbols-outlined text-[20px]" 
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-label-md text-label-md">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-outline-variant flex flex-col gap-1">
        <button className="w-full mb-4 py-2 bg-gradient-to-r from-primary to-tertiary text-on-primary rounded-lg font-label-md text-label-md shadow-md hover:opacity-90 transition-all active:scale-95">
          Upgrade to Pro
        </button>
        <Link
          to="/settings"
          className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface rounded-lg transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">settings</span>
          <span className="font-label-md text-label-md">Settings</span>
        </Link>
        <button
          className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface rounded-lg transition-all text-left"
        >
          <span className="material-symbols-outlined text-[20px]">help</span>
          <span className="font-label-md text-label-md">Support</span>
        </button>
      </div>
    </aside>
  );
}
