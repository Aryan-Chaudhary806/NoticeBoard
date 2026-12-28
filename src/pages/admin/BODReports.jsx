
import { useMemo, useState } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  Search,
  Eye,
  X,
  FileText,
  Download,
} from "lucide-react";

function BODReports() {
  const [reports, setReports] = useState([
    {
      id: "RPT-001",
      member: "Ram Sharma",
      department: "CSIT",
      reportType: "Notice-related",
      relatedNotice: "Final Examination Routine",
      title: "Incorrect examination date",
      date: "2026-12-20",
      pdfFileName: "examination-date-report.pdf",
      status: "Pending",
    },
    {
      id: "RPT-002",
      member: "Sita Thapa",
      department: "BCA",
      reportType: "General",
      relatedNotice: null,
      title: "Missing laboratory facilities",
      date: "2026-12-19",
      pdfFileName: "laboratory-report.pdf",
      status: "Reviewed",
      adminResponse:
        "Thank you. The administration has reviewed this report.",
    },
    {
      id: "RPT-003",
      member: "Hari Karki",
      department: "BIM",
      reportType: "Notice-related",
      relatedNotice: "Department Examination Notice",
      title: "Incorrect department information",
      date: "2026-12-18",
      pdfFileName: "department-information.pdf",
      status: "Pending",
    },
    {
      id: "RPT-004",
      member: "Anita Rai",
      department: "BBS",
      reportType: "General",
      relatedNotice: null,
      title: "Academic improvement suggestion",
      date: "2026-12-17",
      pdfFileName: "academic-suggestion.pdf",
      status: "Reviewed",
      adminResponse:
        "Your suggestion has been received and reviewed.",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);
  const [adminResponse, setAdminResponse] = useState("");

  const pending = reports.filter(
    (report) => report.status === "Pending"
  ).length;

  const reviewed = reports.filter(
    (report) => report.status === "Reviewed"
  ).length;

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        report.member.toLowerCase().includes(search.toLowerCase()) ||
        report.title.toLowerCase().includes(search.toLowerCase()) ||
        report.department.toLowerCase().includes(search.toLowerCase()) ||
        report.id.toLowerCase().includes(search.toLowerCase()) ||
        report.pdfFileName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filter === "All" || report.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [reports, search, filter]);

  const handleMarkReviewed = () => {
    if (!selectedReport) return;

    setReports((previous) =>
      previous.map((report) =>
        report.id === selectedReport.id
          ? {
              ...report,
              status: "Reviewed",
              adminResponse: adminResponse,
            }
          : report
      )
    );

    setSelectedReport(null);
    setAdminResponse("");
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          BOD Reports
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          View and manage reports submitted by BOD members.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Total Reports</p>
              <h2 className="text-3xl font-bold mt-2 text-gray-800">
                {reports.length}
              </h2>
            </div>
            <ClipboardList className="text-green-600" size={28} />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Pending Reports</p>
              <h2 className="text-3xl font-bold mt-2 text-orange-600">
                {pending}
              </h2>
            </div>
            <Clock className="text-orange-500" size={28} />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Reviewed Reports</p>
              <h2 className="text-3xl font-bold mt-2 text-green-600">
                {reviewed}
              </h2>
            </div>
            <CheckCircle className="text-green-600" size={28} />
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="p-5 border-b border-gray-100 space-y-4">
          <h2 className="font-bold text-gray-800 text-lg">
            Submitted Reports
          </h2>

          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search */}
            <div className="flex items-center border border-gray-300 rounded-lg px-3">
              <Search size={17} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search reports..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="px-2 py-2 text-sm outline-none w-full sm:w-52"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Reviewed">Reviewed</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "Report ID",
                  "BOD Member",
                  "Department",
                  "Report Title",
                  "PDF File",
                  "Submitted Date",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {report.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap">
                    {report.member}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {report.department}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap">
                    {report.title}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 whitespace-nowrap">
                      <FileText size={17} className="text-red-500" />
                      PDF
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {report.date}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        report.status === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => {
                        setSelectedReport(report);
                        setAdminResponse(report.adminResponse || "");
                      }}
                      className="flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-900"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-10 text-gray-500 text-sm"
                  >
                    No reports found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Details Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Report Details
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  {selectedReport.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs text-gray-500">BOD Member</p>
                <p className="font-semibold text-gray-800">
                  {selectedReport.member}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Department</p>
                  <p className="text-sm font-medium">
                    {selectedReport.department}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Submitted Date</p>
                  <p className="text-sm font-medium">
                    {selectedReport.date}
                  </p>
                </div>
              </div>

              {selectedReport.reportType === "Notice-related" && (
                <div>
                  <p className="text-xs text-gray-500">Related Notice</p>
                  <p className="text-sm font-medium text-gray-800">
                    {selectedReport.relatedNotice}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs text-gray-500">Report Title</p>
                <p className="font-semibold text-gray-800">
                  {selectedReport.title}
                </p>
              </div>

              {/* PDF File Section */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Submitted PDF Report
                </p>

                <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText size={28} className="text-red-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {selectedReport.pdfFileName}
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF Document · Sample reference
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled
                    title="PDF preview will be available after backend integration"
                    className="flex items-center gap-1 text-gray-400 text-sm cursor-not-allowed"
                  >
                    <Download size={16} />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Actual PDF preview and download will be connected when file
                  storage is implemented.
                </p>
              </div>

              {/* Previous Admin Response */}
              {selectedReport.adminResponse && (
                <div>
                  <p className="text-xs text-gray-500 mb-2">
                    Previous Admin Response
                  </p>
                  <p className="bg-green-50 text-green-800 p-3 rounded-lg text-sm">
                    {selectedReport.adminResponse}
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default BODReports;
