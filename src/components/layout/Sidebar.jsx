
import {
  LayoutDashboard,
  FilePlus2,
  ClipboardList,
  Eye,
  LogOut,
  GraduationCap,
} from "lucide-react";

import { useNavigate, NavLink } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin",
    },
    {
      name: "Publish Notice",
      icon: FilePlus2,
      path: "/admin/publish",
    },
    {
      name: "BOD Reports",
      icon: ClipboardList,
      path: "/admin/reports",
    },
    {
      name: "Notice Viewer",
      icon: Eye,
      path: "/admin/notices",
    },
  ];

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">

      {/* College Branding */}
      <div className="h-20 flex items-center gap-3 px-6 border-b border-gray-100">
    
        <div className="logo-container">
          <img
            src="/logo.png"
            alt="Texas International College Logo"
            className="w-[55px] h-[55px] object-contain shrink-0"
          />
        </div>

        <div>
          <h1 className="font-bold text-gray-800 text-sm">
            College Portal
          </h1>
          <p className="text-xs text-gray-500">
            Notice Management
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="text-xs font-semibold text-gray-400 uppercase mb-4 px-3">
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/admin"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-lg transition ${
                    isActive
                      ? "bg-green-50 text-green-700"
                      : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`
                }
              >
                <Icon size={20} />
                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-500 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">
            Logout
          </span>
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
