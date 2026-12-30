
import { API_ENDPOINTS } from "../../service/api";
import { useNotices } from "../../context/NoticeContext";

import { useState, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";

import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Undo,
  Redo,
  Table as TableIcon,
  X,
} from "lucide-react";

function PublishNotice() {
  const { addNotice } = useNotices();

  // Departments
  const [departments, setDepartments] = useState([]);
  const [loadingDepartments, setLoadingDepartments] = useState(true);
  const [departmentError, setDepartmentError] = useState("");

  // Form states
  const [selectedDepartments, setSelectedDepartments] = useState([]);

  const [noticeDate, setNoticeDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [expiryDate, setExpiryDate] = useState("");
  const [noticeTitle, setNoticeTitle] = useState("");
  const [message, setMessage] = useState("");

  // UI states
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");
  const [showPublishDialog, setShowPublishDialog] = useState(false);
  const [publishing, setPublishing] = useState(false);

  // Fetch departments from API
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoadingDepartments(true);
        setDepartmentError("");

        const token = localStorage.getItem("token");

        const response = await fetch(API_ENDPOINTS.departments, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch departments");
        }

        const data = await response.json();
        setDepartments(data);
      } catch (error) {
        console.error("Department API Error:", error);
        setDepartmentError("Unable to load departments.");
      } finally {
        setLoadingDepartments(false);
      }
    };

    fetchDepartments();
  }, []);

  // TipTap editor
  const editor = useEditor({
    extensions: [
      StarterKit,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: "",
    onUpdate: ({ editor }) => {
      setMessage(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "min-h-[280px] p-4 outline-none text-sm text-gray-700",
      },
    },
  });

  // Select / deselect departments
  const toggleDepartment = (department) => {
    setSelectedDepartments((previous) =>
      previous.includes(department)
        ? previous.filter((item) => item !== department)
        : [...previous, department]
    );

    setFeedback("");
  };

  // Validate form
  const handleCreate = (event) => {
    event.preventDefault();

    if (selectedDepartments.length === 0) {
      setFeedbackType("error");
      setFeedback("Please select at least one department.");
      return;
    }

    if (!noticeTitle.trim()) {
      setFeedbackType("error");
      setFeedback("Please enter the notice title.");
      return;
    }

    if (!editor || editor.isEmpty) {
      setFeedbackType("error");
      setFeedback("Please enter the notice message.");
      return;
    }

    if (expiryDate && expiryDate < noticeDate) {
      setFeedbackType("error");
      setFeedback("Expiry date cannot be earlier than the notice date.");
      return;
    }

    setFeedback("");
    setShowPublishDialog(true);
  };

  // Reset form
  const handleCancel = () => {
    setSelectedDepartments([]);

    setNoticeDate(new Date().toISOString().split("T")[0]);
    setExpiryDate("");

    setNoticeTitle("");
    setMessage("");

    editor?.commands.clearContent();
  };

  // Save or publish notice
  const saveNotice = async (status) => {
    // OPTION 1: Save as Pending
    if (status === "Pending") {
      const notice = {
        title: noticeTitle.trim(),
        department: selectedDepartments,
        date: noticeDate,
        expiryDate: expiryDate,
        content: message,
        status: "Pending",
      };

      addNotice(notice);

      setShowPublishDialog(false);
      handleCancel();

      setFeedbackType("success");
      setFeedback(
        "Notice saved as pending. You can publish it later from Notice Viewer."
      );

      return;
    }

    // OPTION 2: Publish through backend API
    try {
      setPublishing(true);
      setFeedback("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      for (const department of selectedDepartments) {
        const params = new URLSearchParams();

        params.append("title", noticeTitle.trim());
        params.append("description", message);
        params.append("department", department);

        if (expiryDate) {
          params.append("expiryDate", expiryDate);
        }

        const response = await fetch(
          `${API_ENDPOINTS.publishNotice}?${params.toString()}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const responseText = await response.text();

        console.log("Publish API Status:", response.status);
        console.log("Publish API Response:", responseText);
        console.log("Department:", department);

        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}: ${responseText || "Unknown server error"}`
          );
        }
      }

      setShowPublishDialog(false);
      handleCancel();

      setFeedbackType("success");
      setFeedback(
        `Notice published successfully for ${selectedDepartments.join(", ")}.`
      );
    } catch (error) {
      console.error("Publish Notice Error:", error);

      setFeedbackType("error");
      setFeedback(error.message || "Unable to publish notice.");
    } finally {
      setPublishing(false);
    }
  };

  if (!editor) {
    return <p>Loading editor...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Publish Notice
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Create a notice and select the departments that should receive it.
        </p>
      </div>

      {/* Notice Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 md:p-8 space-y-7"
      >

        {/* Departments */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Department(s)
          </label>

          {loadingDepartments ? (
            <p className="text-sm text-gray-500">
              Loading departments...
            </p>
          ) : departmentError ? (
            <div className="text-sm text-red-600">
              {departmentError}

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="ml-2 underline"
              >
                Reload
              </button>
            </div>
          ) : departments.length === 0 ? (
            <p className="text-sm text-gray-500">
              No departments available.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {departments.map((department) => {
                const isSelected = selectedDepartments.includes(
                  department.name
                );

                return (
                  <button
                    key={department.id}
                    type="button"
                    onClick={() => toggleDepartment(department.name)}
                    className={`px-6 py-3 rounded-lg border font-semibold text-sm transition ${
                      isSelected
                        ? "bg-green-600 text-white border-green-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-green-500 hover:text-green-700"
                    }`}
                  >
                    {department.name}
                  </button>
                );
              })}
            </div>
          )}

          <p className="text-xs text-gray-400 mt-3">
            {selectedDepartments.length} department(s) selected
          </p>
        </div>

        {/* Notice Date */}
        <div className="max-w-md">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Date
          </label>

          <input
            type="date"
            value={noticeDate}
            onChange={(event) => setNoticeDate(event.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Expiry Date */}
        <div className="max-w-md">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Expiry Date (Optional)
          </label>

          <input
            type="date"
            value={expiryDate}
            min={noticeDate}
            onChange={(event) => setExpiryDate(event.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500"
          />

          <p className="text-xs text-gray-400 mt-2">
            The notice will automatically be deleted the day after its expiry date.
          </p>
        </div>

        {/* Title */}
        <div className="max-w-2xl">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Title
          </label>

          <input
            type="text"
            value={noticeTitle}
            onChange={(event) => setNoticeTitle(event.target.value)}
            placeholder="Enter notice title..."
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Message Editor */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Message
          </label>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-2 border border-gray-300 rounded-t-lg p-2 bg-gray-50">

            <button
              type="button"
              title="Bold"
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive("bold") ? "bg-green-100 text-green-700" : ""
              }`}
            >
              <Bold size={18} />
            </button>

            <button
              type="button"
              title="Italic"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive("italic") ? "bg-green-100 text-green-700" : ""
              }`}
            >
              <Italic size={18} />
            </button>

            <div className="w-px h-6 bg-gray-300 mx-1" />

            <button
              type="button"
              title="Bullet List"
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className="p-2 rounded hover:bg-gray-200"
            >
              <List size={18} />
            </button>

            <button
              type="button"
              title="Numbered List"
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              className="p-2 rounded hover:bg-gray-200"
            >
              <ListOrdered size={18} />
            </button>

            <div className="w-px h-6 bg-gray-300 mx-1" />

            <button
              type="button"
              title="Insert Table"
              onClick={() =>
                editor.chain().focus().insertTable({
                  rows: 3,
                  cols: 3,
                  withHeaderRow: true,
                }).run()
              }
              className="p-2 rounded hover:bg-gray-200"
            >
              <TableIcon size={18} />
            </button>

            <div className="w-px h-6 bg-gray-300 mx-1" />

            <button
              type="button"
              title="Undo"
              onClick={() => editor.chain().focus().undo().run()}
              className="p-2 rounded hover:bg-gray-200"
            >
              <Undo size={18} />
            </button>

            <button
              type="button"
              title="Redo"
              onClick={() => editor.chain().focus().redo().run()}
              className="p-2 rounded hover:bg-gray-200"
            >
              <Redo size={18} />
            </button>
          </div>

          {/* Editor Area */}
          <div className="border border-gray-300 rounded-b-lg overflow-hidden focus-within:ring-2 focus-within:ring-green-500">
            <EditorContent editor={editor} />
          </div>

          <p className="text-xs text-gray-400 mt-2">
            You can write in any language supported by your keyboard and insert tables into your notice.
          </p>
        </div>

        {/* Feedback */}
        {feedback && (
          <div
            className={`text-sm p-3 rounded-lg ${
              feedbackType === "error"
                ? "bg-red-50 text-red-700"
                : "bg-green-50 text-green-700"
            }`}
          >
            {feedback}
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={publishing}
            className="px-8 py-3 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition disabled:opacity-50"
          >
            Create
          </button>

          <button
            type="button"
            disabled={publishing}
            onClick={() => {
              handleCancel();
              setFeedback("");
            }}
            className="px-8 py-3 bg-white text-gray-600 border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Confirmation Dialog */}
      {showPublishDialog && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">

            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-800">
                Publish Notice?
              </h2>

              <button
                type="button"
                disabled={publishing}
                onClick={() => setShowPublishDialog(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Do you want to publish this notice now? If you choose No,
              it will be saved as pending and can be published later
              from Notice Viewer.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">

              {/* Yes, Publish */}
              <button
                type="button"
                disabled={publishing}
                onClick={() => saveNotice("Verified")}
                className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-50"
              >
                {publishing ? "Publishing..." : "Yes, Publish"}
              </button>

              {/* No, Save for Later */}
              <button
                type="button"
                disabled={publishing}
                onClick={() => saveNotice("Pending")}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 disabled:opacity-50"
              >
                No, Save for Later
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PublishNotice;
