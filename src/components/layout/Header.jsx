
import { Bell, UserCircle } from "lucide-react";

function Header() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      {/* Left Side */}
      <div>
        <h2 className="text-xl font-bold text-gray-800">
          Admin Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Welcome back, Administrator!
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <button className="relative text-gray-500 hover:text-green-600">
          <Bell size={22} />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-5">

          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <UserCircle size={26} className="text-green-700" />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Administrator
            </p>
            <p className="text-xs text-gray-500">
              Admin Account
            </p>
          </div>

        </div>
      </div>

    </header>
  );
}

export default Header;
