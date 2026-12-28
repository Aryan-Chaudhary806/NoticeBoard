
import {
  FileText,
  ClipboardList,
  CheckCircle,
  Clock,
  Download,
} from "lucide-react";

function BODDashboard() {
  const recentReports = [
    {
      id: "RPT-001",
      title: "Incorrect examination date",
      department: "IT",
      date: "2026-12-26",
      pdfFileName: "examination-date-report.pdf",
      pdfUrl: "https://example.com/reports/examination-date-report.pdf",
    },
    {
      id: "RPT-002",
      title: "Missing laboratory facilities",
      department: "HR",
      date: "2026-12-25",
      pdfFileName: "laboratory-report.pdf",
      pdfUrl: "https://example.com/reports/laboratory-report.pdf",
    },
    {
      id: "RPT-003",
      title: "Academic improvement suggestion",
      department: "Arts",
      date: "2026-12-24",
      pdfFileName: "academic-suggestion.pdf",
      pdfUrl: "https://example.com/reports/academic-suggestion.pdf",
    },
  ];

  const stats = [
    {
      title: "Available Notices",
      value: "12",
      icon: FileText,
      color: "blue",
    },
    {
      title: "Reports Submitted",
      value: "08",
      icon: ClipboardList,
      color: "green",
    },
    {
      title: "Reviewed Reports",
      value: "05",
      icon: CheckCircle,
      color: "purple",
    },
    {
      title: "Pending Reports",
      value: "03",
      icon: Clock,
      color: "orange",
    },
  ];

  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, BOD Member!
        </h1>
        <p className="text-gray-500 mt-2">
          Manage notices and submit reports to the administration.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>
                  <h2 className="text-3xl font-bold text-gray-800 mt-3">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${colors[stat.color]}`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Submitted Reports */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">
            Recent Submitted Reports
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Track the reports you have submitted.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-6 py-4 font-medium">Report ID</th>
                <th className="px-6 py-4 font-medium">Report Title</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">PDF Document</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {report.id}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-gray-800">
                    {report.title}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {report.department}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {report.date}
                  </td>

                  <td className="px-6 py-4">
                    <a
                      href={report.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      <Download size={16} />
                      Download
                    </a>
                    <p className="text-xs text-gray-400 mt-1">
                      {report.pdfFileName}
                    </p>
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

export default BODDashboard;
