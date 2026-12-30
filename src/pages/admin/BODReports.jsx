
import { useEffect, useMemo, useState } from "react";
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

import { API_ENDPOINTS } from "../../service/api";

function BODReports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Fetch reports from backend
  const fetchReports = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(API_ENDPOINTS.retrieve, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch submitted reports."
        );
      }

      const reportList = Array.isArray(data) ? data : data.data || [];

      setReports(
        reportList.map((report) => ({
          ...report,
          status: report.status || "PENDING",
        }))
      );
    } catch (err) {
      console.error("Fetch reports error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Summary counts
  const pending = reports.filter(
    (report) => report.status?.toUpperCase() === "PENDING"
  ).length;

  const reviewed = reports.filter(
    (report) => report.status?.toUpperCase() === "REVIEWED"
  ).length;

  // Search and filter
  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        String(report.id ?? "").toLowerCase().includes(searchValue) ||
        String(report.title ?? "").toLowerCase().includes(searchValue) ||
        String(report.department ?? "").toLowerCase().includes(searchValue) ||
        String(report.postedBy ?? "").toLowerCase().includes(searchValue);

      const matchesStatus =
        filter === "All" ||
        report.status?.toUpperCase() === filter.toUpperCase();

      return matchesSearch && matchesStatus;
    });
  }, [reports, search, filter]);

  // Open PDF using authenticated backend endpoint
  const handleOpenPDF = async (reportId) => {
    const token = localStorage.getItem("token");

    const newTab = window.open("about:blank", "_blank");

    if (!newTab) {
      setPdfError("Please allow pop-ups to open the PDF.");
      return;
    }

    setPdfLoading(true);
    setPdfError("");

    try {
      const response = await fetch(
        API_ENDPOINTS.fileRetrieve(reportId),
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Unable to open PDF (${response.status}).`);
      }

      const blob = await response.blob();

      if (
        blob.type &&
        blob.type !== "application/pdf" &&
        blob.type !== "application/octet-stream"
      ) {
        throw new Error("The server did not return a PDF file.");
      }

      const pdfUrl = URL.createObjectURL(blob);
      newTab.location.href = pdfUrl;
    } catch (err) {
      newTab.close();
      setPdfError(err.message || "Unable to open PDF.");
    } finally {
      setPdfLoading(false);
    }
  };

  // Update report status in backend
  const handleMarkReviewed = async () => {
    if (!selectedReport || updatingStatus) return;

    setUpdatingStatus(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        API_ENDPOINTS.updateReportStatus(selectedReport.id),
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: "REVIEWED",
          }),
        }
      );

      const responseData = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          responseData?.message || "Unable to update report status."
        );
      }

      const updatedReport = {
        ...selectedReport,
        status: "REVIEWED",
      };

      setReports((previous) =>
        previous.map((report) =>
          report.id === selectedReport.id
            ? updatedReport
            : report
        )
      );

      setSelectedReport(updatedReport);
    } catch (err) {
      console.error("Update status error:", err);
      alert(err.message || "Failed to update report status.");
    } finally {
      setUpdatingStatus(false);
    }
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
              <option value="PENDING">Pending</option>
              <option value="REVIEWED">Reviewed</option>
            </select>
          </div>
        </div>

        {/* Loading and Error */}
        {loading ? (
          <p className="text-center py-10 text-gray-500">
            Loading reports...
          </p>
        ) : error ? (
          <p className="text-center py-10 text-red-600">
            {error}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    "Report ID",
                    "BOD Member",
                    "Department",
                    "Report Title",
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
                {filteredReports.map((report) => {
                  const isPending =
                    report.status?.toUpperCase() === "PENDING";

                  return (
                    <tr key={report.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 text-sm font-medium text-gray-700">
                        {report.id}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap">
                        {report.postedBy || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {report.department || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap">
                        {report.title || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">
                        {report.date
                          ? new Date(report.date).toLocaleDateString("en-GB")
                          : "N/A"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            isPending
                              ? "bg-orange-100 text-orange-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {isPending ? "Pending" : "Reviewed"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => {
                            setSelectedReport(report);
                            setPdfError("");
                          }}
                          className="flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-900"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {filteredReports.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-10 text-gray-500 text-sm"
                    >
                      No reports found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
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
                  {selectedReport.postedBy || "N/A"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Department</p>
                  <p className="text-sm font-medium">
                    {selectedReport.department || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Submitted Date</p>
                  <p className="text-sm font-medium">
                    {selectedReport.date
                      ? new Date(selectedReport.date).toLocaleDateString("en-GB")
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500">Report Title</p>
                <p className="font-semibold text-gray-800">
                  {selectedReport.title || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Description</p>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                  {selectedReport.description || "No description provided."}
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
                        Report #{selectedReport.id}
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF Document
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenPDF(selectedReport.id)}
                    disabled={pdfLoading}
                    className="flex items-center gap-1 text-green-700 hover:text-green-900 text-sm font-medium disabled:opacity-50"
                  >
                    <Download size={16} />
                    <span>
                      {pdfLoading ? "Opening..." : "Open PDF"}
                    </span>
                  </button>
                </div>

                {pdfError && (
                  <p className="text-xs text-red-600 mt-2">
                    {pdfError}
                  </p>
                )}
              </div>

              {/* Status */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500 mb-2">
                  Report Status
                </p>

                {selectedReport.status?.toUpperCase() === "PENDING" ? (
                  <button
                    onClick={handleMarkReviewed}
                    disabled={updatingStatus}
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
                  >
                    <CheckCircle size={16} />
                    {updatingStatus
                      ? "Updating..."
                      : "Mark as Reviewed"}
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
                    <CheckCircle size={18} />
                    Report Reviewed
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BODReports;
