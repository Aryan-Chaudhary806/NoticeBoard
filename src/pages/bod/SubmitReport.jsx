
import { useState } from "react";
import { FileText, Upload, ClipboardList, X } from "lucide-react";

function SubmitReport() {
  const [title, setTitle] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [message, setMessage] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!department || !title.trim() || !pdfFile) {
      setMessage("Please complete all fields and attach a PDF report.");
      return;
    }

    if (pdfFile.type !== "application/pdf") {
      setMessage("Please upload a valid PDF file.");
      return;
    }

    setMessage(
      `Your general report is ready for the ${department} department! Backend submission will be connected later.`
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Submit General Report
        </h1>
        <p className="text-gray-500 mt-2">
          Submit a general report to the appropriate department.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6"
      >
        {/* Destination Department */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Send Report To
          </label>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            required
          >
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Arts">Arts</option>
          </select>

          <p className="text-xs text-gray-400 mt-2">
            Only the selected department should have access to this report.
          </p>
        </div>

        {/* Report Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Report Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter report title"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        {/* PDF Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Report (PDF)
          </label>

          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-green-400 transition">
            <Upload className="mx-auto text-gray-400 mb-3" size={30} />

            <p className="text-sm font-medium text-gray-700">
              Choose a PDF file to upload
            </p>

            <p className="text-xs text-gray-400 mt-1">
              PDF files only
            </p>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => {
                setPdfFile(e.target.files[0] || null);
                setMessage("");
              }}
              className="mt-4 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              required
            />
          </div>

          {pdfFile && (
            <div className="mt-3 flex items-center justify-between bg-green-50 p-3 rounded-xl">
              <div className="flex items-center gap-2 text-sm text-green-700">
                <FileText size={18} />
                {pdfFile.name}
              </div>

              <button
                type="button"
                onClick={() => {
                  setPdfFile(null);
                  setMessage("");
                }}
                className="text-red-500 hover:text-red-700"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        {message && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm">
            {message}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition"
          >
            <ClipboardList size={18} />
            Submit Report
          </button>
        </div>
      </form>
    </div>
  );
}

export default SubmitReport;
