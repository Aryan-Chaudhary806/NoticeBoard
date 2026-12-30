
import { useEffect, useState } from "react";
import {
  FileText,
  Upload,
  ClipboardList,
  X,
  Loader2,
} from "lucide-react";
import { API_ENDPOINTS } from "../../service/api";

function SubmitReport() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [department, setDepartment] = useState("");

  const [departments, setDepartments] = useState([]);
  const [loadingDepartments, setLoadingDepartments] = useState(true);
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Load departments from backend
  useEffect(() => {
  const fetchDepartments = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(API_ENDPOINTS.departments, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Unable to load departments: ${response.status}`);
      }

      const data = await response.json();

      console.log("Departments API response:", data);

      setDepartments(
        Array.isArray(data) ? data : data.data || []
      );
    } catch (error) {
      console.error("Department loading error:", error);
      setMessage(error.message);
      setMessageType("error");
    } finally {
      setLoadingDepartments(false);
    }
  };

  fetchDepartments();
}, []);

  // Submit report to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!department || !title.trim() || !pdfFile) {
      setMessage("Please complete all required fields.");
      setMessageType("error");
      return;
    }

    if (pdfFile.type !== "application/pdf") {
      setMessage("Please upload a valid PDF file.");
      setMessageType("error");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Your session has expired. Please log in again.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      // File is sent as multipart/form-data
      const formData = new FormData();
      formData.append("file", pdfFile);

      // Title, description and department are query parameters
      const params = new URLSearchParams({
        title: title.trim(),
        department: department,
      });

      if (description.trim()) {
        params.append("description", description.trim());
      }

      const response = await fetch(
        `${API_ENDPOINTS.report}?${params.toString()}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const responseText = await response.text();

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error ||
          `Report submission failed (${response.status}).`
        );
      }

      setMessage(
        result.message || "Your report was submitted successfully!"
      );
      setMessageType("success");

      // Clear form after successful submission
      setTitle("");
      setDescription("");
      setDepartment("");
      setPdfFile(null);

      const fileInput = document.getElementById("report-file");
      if (fileInput) fileInput.value = "";

    } catch (error) {
      console.error("Report submission error:", error);
      setMessage(error.message || "Unable to submit report.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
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
            disabled={loadingDepartments}
          >
            <option value="">
              {loadingDepartments
                ? "Loading departments..."
                : "Select Department"}
            </option>

            {departments.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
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

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description (Optional)
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter a short description about the report"
            rows="4"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 resize-none"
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
              id="report-file"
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
                <span className="break-all">{pdfFile.name}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPdfFile(null);
                  document.getElementById("report-file").value = "";
                  setMessage("");
                }}
                className="text-red-500 hover:text-red-700"
                disabled={loading}
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Success / Error Message */}
        {message && (
          <div
            className={`p-4 rounded-xl text-sm ${
              messageType === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || loadingDepartments}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-xl font-medium transition"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <ClipboardList size={18} />
                Submit Report
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default SubmitReport;
