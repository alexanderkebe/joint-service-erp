import { LayoutDashboard, FileText, Inbox, Calendar, Archive, HelpCircle, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
  { icon: FileText, label: 'Branch Reports', to: '/reports' },
  { icon: Inbox, label: 'Approvals Inbox', to: '/approvals' },
  { icon: Calendar, label: 'Meeting Manager', to: '/meetings' },
  { icon: Archive, label: 'File Archive', to: '/archive' },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>የጋራ አገልግሎት</h2>
        <p>South Addis Office</p>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <a href="#" className="nav-item">
          <HelpCircle size={20} />
          <span>Support</span>
        </a>
        <a href="#" className="nav-item">
          <LogOut size={20} />
          <span>Sign Out</span>
        </a>
      </div>
    </aside>
  );
}
