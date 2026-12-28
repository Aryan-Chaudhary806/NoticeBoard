
import { useState } from "react";
import {
  Eye,
  Search,
  CheckCircle,
  Clock,
  X,
  Send,
  Trash2,
} from "lucide-react";

import { useNotices } from "../../context/NoticeContext";

function NoticeViewer() {
  const { notices, publishNotice, deleteNotice } = useNotices();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedNotice, setSelectedNotice] = useState(null);

  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.department.join(", ").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || notice.status === filterStatus;

    const matchesFromDate =
      !fromDate || notice.date >= fromDate;

    const matchesToDate =
      !toDate || notice.date <= toDate;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesFromDate &&
      matchesToDate
    );
  });

  const handlePublish = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to publish this notice?"
    );

    if (!confirmed) return;

    publishNotice(id);
    setSelectedNotice(null);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (!confirmed) return;

    deleteNotice(id);
    setSelectedNotice(null);
  };

  const pendingCount = notices.filter(
    (notice) => notice.status === "Pending"
  ).length;

  const verifiedCount = notices.filter(
    (notice) => notice.status === "Verified"
  ).length;

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Notice Viewer
        </h1>

        <p className="text-gray-500 mt-1">
          Review, publish and manage notices.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Notices</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            {notices.length}
          </h2>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Pending Publication</p>
          <h2 className="text-2xl font-bold text-orange-600 mt-2">
            {pendingCount}
          </h2>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Published / Verified</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {verifiedCount}
          </h2>
        </div>

      </div>

      {/* Notice Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-gray-200 flex flex-col gap-4">

          <h2 className="font-semibold text-gray-800">
            All Notices
          </h2>

          {/* Search and Status */}
          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search notices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm w-full sm:w-64 outline-none focus:border-green-600"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            >
              <option value="All">All Notices</option>
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
            </select>

          </div>

          {/* Date Range */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                From Date
              </label>

              <input
                type="date"
                value={fromDate}
                max={toDate || undefined}
                onChange={(e) => setFromDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                To Date
              </label>

              <input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(e) => setToDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setFromDate("");
                setToDate("");
              }}
              className="px-4 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
            >
              Clear Dates
            </button>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">

            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">Notice</th>
                <th className="px-5 py-4 font-medium">Department</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredNotices.map((notice) => (
                <tr key={notice.id} className="hover:bg-gray-50">

                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {notice.title}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      {notice.id}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {notice.department.join(", ")}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {notice.date}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        notice.status === "Verified"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {notice.status === "Verified" ? (
                        <CheckCircle size={13} />
                      ) : (
                        <Clock size={13} />
                      )}

                      {notice.status === "Verified"
                        ? "Verified"
                        : "Pending"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedNotice(notice)}
                      className="flex items-center gap-2 text-green-700 hover:text-green-900 font-medium"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>

                </tr>
              ))}

              {filteredNotices.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-10 text-gray-500"
                  >
                    No notices found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* Notice Details Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 border-b">

              <h2 className="text-lg font-bold text-gray-800">
                Notice Details
              </h2>

              <button
                onClick={() => setSelectedNotice(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={22} />
              </button>

            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">

              <div>
                <p className="text-xs text-gray-400">
                  {selectedNotice.id}
                </p>

                <h3 className="text-xl font-bold text-gray-800 mt-1">
                  {selectedNotice.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <p className="text-xs text-gray-400">
                    Department
                  </p>

                  <p className="text-sm font-medium mt-1">
                    {selectedNotice.department.join(", ")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Notice Date
                  </p>

                  <p className="text-sm font-medium mt-1">
                    {selectedNotice.date}
                  </p>
                </div>

              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Notice Content
                </p>

                <div
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-700 notice-content"
                  dangerouslySetInnerHTML={{
                    __html: selectedNotice.content,
                  }}
                />
              </div>

              {/* Status */}
              <div className="pt-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedNotice.status === "Verified"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {selectedNotice.status === "Verified"
                    ? "Published / Verified"
                    : "Pending Publication"}
                </span>
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center pt-4 border-t">

                <button
                  onClick={() => handleDelete(selectedNotice.id)}
                  className="flex items-center gap-2 border border-red-300 text-red-600 hover:bg-red-50 px-5 py-2.5 rounded-lg text-sm font-semibold"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

                {selectedNotice.status === "Pending" && (
                  <button
                    onClick={() => handlePublish(selectedNotice.id)}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
                  >
                    <Send size={16} />
                    Publish Notice
                  </button>
                )}

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default NoticeViewer;
