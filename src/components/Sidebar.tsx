import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarItem {
  label: string;
  path: string;
  icon?: string;
  children?: SidebarItem[];
}

interface SidebarProps {
  onClose?: () => void;
}

const Sidebar = ({ onClose }: SidebarProps) => {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(['truck', 'car-type', 'clients']);

  const menuItems: SidebarItem[] = [
    {
      label: 'Dashboard',
      path: '/',
      icon: '📊',
    },
    {
      label: 'Truck',
      path: '/truck',
      icon: '🚛',
      children: [
        { label: 'View Truck', path: '/truck/view' },
        { label: 'Add Truck', path: '/truck/add' },
      ],
    },
    {
      label: 'Car Type',
      path: '/car-type',
      icon: '🚗',
      children: [
        { label: 'View Car Type', path: '/car-type/view' },
        { label: 'Add Car Type', path: '/car-type/add' },
      ],
    },
    {
      label: 'Clients',
      path: '/clients',
      icon: '👥',
      children: [
        { label: 'View Clients', path: '/clients/view' },
        { label: 'Add Client', path: '/clients/add' },
      ],
    },
    {
      label: 'Camera',
      path: '/camera',
      icon: '📷',
    },
  ];

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label.toLowerCase())
        ? prev.filter((item) => item !== label.toLowerCase())
        : [...prev, label.toLowerCase()]
    );
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const isExpanded = (label: string) => {
    return expandedItems.includes(label.toLowerCase());
  };

  return (
    <div className="h-full w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700 relative">
        <button
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 p-1 text-slate-400 hover:text-white transition-colors"
          aria-label="Close menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-blue-400">Oil Transport</h1>
        <p className="text-sm text-slate-400">Monitoring System</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        {menuItems.map((item) => (
          <div key={item.path}>
            {item.children ? (
              <>
                <button
                  onClick={() => toggleExpand(item.label)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg mb-1 transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span>{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <svg
                    className={`w-4 h-4 transform transition-transform ${isExpanded(item.label) ? 'rotate-90' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                {isExpanded(item.label) && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`block px-4 py-2 rounded-lg transition-colors ${
                          isActive(child.path)
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  isActive(item.path)
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            )}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors">
          <span>🚪</span>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
