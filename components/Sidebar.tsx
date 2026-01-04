
import React from 'react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'generator', label: 'Post Generator', icon: 'fa-wand-magic-sparkles' },
    { id: 'image-caption', label: 'Image Captioner', icon: 'fa-image' },
    { id: 'calendar', label: 'Content Calendar', icon: 'fa-calendar-days' },
    { id: 'brand-voice', label: 'Brand Voice', icon: 'fa-bullhorn' },
    { id: 'history', label: 'History', icon: 'fa-clock-rotate-left' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex-shrink-0 hidden md:flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
          <i className="fas fa-paper-plane text-white text-xl"></i>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          PostCraft
        </h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeView === item.id
                ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <i className={`fas ${item.icon} w-5`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-2">Pro Plan</p>
          <p className="text-sm mb-4">Unlock unlimited generations and brand voices.</p>
          <button className="w-full py-2 bg-white text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
