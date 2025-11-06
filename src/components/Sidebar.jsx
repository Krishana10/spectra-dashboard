import { Link, useLocation } from "react-router-dom";
import { Home, BarChart2, Users, Mail, Calendar, Settings, LogOut } from "lucide-react";

const navItems = [
  { name: "Dashboard", icon: <Home size={20} />, path: "/" },
  { name: "Analytics", icon: <BarChart2 size={20} />, path: "/analytics" },
  { name: "Contacts", icon: <Users size={20} />, path: "/contacts" },
  { name: "Mail", icon: <Mail size={20} />, path: "/mail" },
  { name: "Calendar", icon: <Calendar size={20} />, path: "/calendar" },
  { name: "Settings", icon: <Settings size={20} />, path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-[#0E1420] flex flex-col p-4">
      <div className="text-indigo-400 font-bold text-xl mb-8">SPECTRA</div>
      <nav className="flex-1 space-y-3">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
              location.pathname === item.path
                ? "bg-indigo-600 text-white"
                : "text-gray-400 hover:bg-indigo-900 hover:text-white"
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
      <Link
        to="/logout"
        className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-indigo-900 hover:text-white mt-8"
      >
        <LogOut size={20} />
        <span>Log out</span>
      </Link>
    </aside>
  );
}
