
import { NavLink, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  FileText,
  ClipboardList,
  LogOut,
} from "lucide-react";

function BODSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };
  const menuItems = [
    {
      name: "Dashboard",
      path: "/bod",
      icon: LayoutDashboard,
    },
    {
      name: "Notices",
      path: "/bod/notices",
      icon: FileText,
    },
    {
      name: "Submit Reports",
      path: "/bod/reports",
      icon: ClipboardList,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Branding */}
      <div className="h-20 flex items-center gap-3 px-6 border-b border-gray-100">
        <div className="logo-container">
          <img src="/logo.png" 
          alt="Texas International College Logo" 
           className="w-[55px] h-[55px] object-contain shrink-0"
          />

        </div>

        <div>
          <h1 className="font-bold text-gray-800 text-lg">
            College Portal
          </h1>
          <p className="text-xs text-gray-500">
            BOD Management
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-4">
          BOD Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/bod"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-green-50 text-green-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default BODSidebar;
