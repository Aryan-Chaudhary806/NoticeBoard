
import {
  FileText,
  ClipboardList,
  Eye,
  Building2,
  ArrowUpRight,
} from "lucide-react";

function AdminDashboard() {
  const stats = [
    {
      title: "Published Notices",
      value: "24",
      description: "Total published notices",
      icon: FileText,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Pending Reports",
      value: "08",
      description: "Awaiting BOD review",
      icon: ClipboardList,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Under Review",
      value: "05",
      description: "Notices being checked",
      icon: Eye,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Departments",
      value: "06",
      description: "Registered departments",
      icon: Building2,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  const notices = [
    {
      id: 1,
      title: "Final Examination Routine",
      department: "CSIT",
      date: "2026-12-20",
      status: "Published",
    },
    {
      id: 2,
      title: "Holiday Announcement",
      department: "Administration",
      date: "2026-12-19",
      status: "Under Review",
    },
    {
      id: 3,
      title: "Project Submission Deadline",
      department: "Management",
      date: "2026-12-18",
      status: "Published",
    },
    {
      id: 4,
      title: "Semester Registration Notice",
      department: "Examination",
      date: "2026-12-17",
      status: "Draft",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Overview
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Here's what's happening in your college notice board.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"
            >
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold text-gray-800 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <Icon size={24} />
                </div>

              </div>

              <p className="text-xs text-gray-400 mt-4">
                {stat.description}
              </p>
            </div>
          );
        })}

      </div>

      {/* Recent Notices */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Recent Notices
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Latest notices from different departments.
            </p>
          </div>

          <button className="flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-800">
            View All
            <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Notice Title
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Department
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Notice Date
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {notices.map((notice) => (
                <tr key={notice.id} className="hover:bg-gray-50">

                  <td className="px-6 py-4 text-sm font-medium text-gray-800">
                    {notice.title}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {notice.department}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {notice.date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        notice.status === "Published"
                          ? "bg-green-100 text-green-700"
                          : notice.status === "Under Review"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {notice.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;
