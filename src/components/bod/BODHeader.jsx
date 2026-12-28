
import { Bell, UserCircle } from "lucide-react";

function BODHeader() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          BOD Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Board of Directors Management Panel
        </p>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-gray-500 hover:text-green-600">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">
              BOD Member
            </p>
            <p className="text-xs text-gray-500">
              Member Account
            </p>
          </div>

          <div className="bg-green-50 text-green-700 rounded-full p-2">
            <UserCircle size={27} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default BODHeader;
