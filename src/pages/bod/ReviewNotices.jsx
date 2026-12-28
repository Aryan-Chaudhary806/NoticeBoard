
import { FileText, Search } from "lucide-react";
import { useState } from "react";

function ReviewNotices() {
  const [search, setSearch] = useState("");
  const [selectedNotice, setSelectedNotice] = useState(null);

  const notices = [
  {
    id: "N001",
    title: "Final Examination Routine",
    department: "CSIT, BCA",
    date: "2026-12-20",
    content:
      "The final examination routine has been published. All students are requested to check their examination dates and prepare accordingly.",
  },
  {
    id: "N002",
    title: "Project Submission Deadline",
    department: "CSIT",
    date: "2026-12-18",
    content:
      "All students must submit their final year project before the announced deadline. Late submissions may not be accepted.",
  },
  {
    id: "N003",
    title: "College Annual Program",
    department: "BCA, BIM, BBS",
    date: "2026-12-15",
    content:
      "The college annual program will include cultural performances, presentations, and other activities.",
  },
];

  const filteredNotices = notices.filter((notice) =>
    notice.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
           Notices
        </h1>
        <p className="text-gray-500 mt-2">
          Review published notices and report any incorrect information.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <div className="relative max-w-md">
          <Search
            size={19}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search notices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:border-green-500"
          />
        </div>
      </div>


{/* Notice Details Modal */}
{selectedNotice && (
  <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
    <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6 sm:p-8">

      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <p className="text-sm text-green-600 font-medium">
            Published Notice
          </p>
          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            {selectedNotice.title}
          </h2>
        </div>

        <button
          onClick={() => setSelectedNotice(null)}
          className="text-gray-400 hover:text-gray-700 text-2xl"
        >
          &times;
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4 mb-6">
        <div>
          <p className="text-xs text-gray-500">Notice ID</p>
          <p className="text-sm font-medium text-gray-800 mt-1">
            {selectedNotice.id}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Published Date</p>
          <p className="text-sm font-medium text-gray-800 mt-1">
            {selectedNotice.date}
          </p>
        </div>

        <div className="col-span-2">
          <p className="text-xs text-gray-500">Departments</p>
          <p className="text-sm font-medium text-gray-800 mt-1">
            {selectedNotice.department}
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-2">
          Notice Content
        </h3>

        <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
          {selectedNotice.content}
        </p>
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={() => setSelectedNotice(null)}
          className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium"
        >
          Close
        </button>
        
      </div>

    </div>
  </div>
)}


      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-50 text-green-600 p-3 rounded-xl">
                <FileText size={23} />
              </div>
              <span className="text-xs text-gray-400">
                {notice.id}
              </span>
            </div>

            <h3 className="font-semibold text-gray-800 text-lg">
              {notice.title}
            </h3>

            <p className="text-sm text-gray-500 mt-3">
              Department: {notice.department}
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Published: {notice.date}
            </p>

            <button
    onClick={() => setSelectedNotice(notice)}
    className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl text-sm font-medium transition"
    >
    View Notice
    </button>
          </div>
        ))}

        {filteredNotices.length === 0 && (
          <p className="text-gray-500 col-span-full">
            No notices found.
          </p>
        )}
      </div>
    </div>
  );
}

export default ReviewNotices;
