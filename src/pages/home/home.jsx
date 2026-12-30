
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  GraduationCap,
  Bell,
  CalendarDays,
  AlertCircle,
  RefreshCw,
  FileText,
  Megaphone,
  ArrowRight,
} from "lucide-react";

const API_URL = "http://10.10.49.87:8081";

function UserNoticeBoard() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingTime, setRemainingTime] = useState(60);

  // Fetch notices from backend
  const fetchNotices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/viewers/notices`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch notices");
      }

      const data = await response.json();

      const sortedNotices = data.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      setNotices(sortedNotices);
      setCurrentIndex(0);
      setRemainingTime(60);
    } catch (err) {
      console.error("Notice API Error:", err);
      setError(
        "Unable to load notices. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  // Switch notice every 60 seconds
  useEffect(() => {
    if (notices.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((previous) =>
        (previous + 1) % notices.length
      );
      setRemainingTime(60);
    }, 60000);

    return () => clearInterval(interval);
  }, [notices.length]);

  // Countdown
  useEffect(() => {
    if (notices.length <= 1) return;

    const timer = setInterval(() => {
      setRemainingTime((previous) =>
        previous <= 1 ? 60 : previous - 1
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [notices.length, currentIndex]);

  const currentNotice = notices[currentIndex];

  const formattedDate = currentNotice?.date
    ? new Date(currentNotice.date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-[#faf9fd] text-slate-800">

      {/* HEADER */}
      <header className="shrink-0 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">

          <div className="flex items-center gap-4">
            <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-violet-50 text-violet-700">
            <div className="logo-container">
                <img src="/logo.png" 
                alt="Texas International College Logo"
                 className="w-[55px] h-[55px] object-contain shrink-0"
                  />
            </div>
            </div>

            <div>
              <h1 className="text-lg md:text-2xl font-bold tracking-tight text-slate-900">
                Texas International College
              </h1>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                Official Notice Board
              </p>
            </div>
          </div>

          <div className="header-actions">
            <button
            className="login-btn"
            onClick={() => navigate("/login")}
            >
            
              <Link
                to="/login"
                className="px-5 py-2.5 rounded-lg bg-violet-700 text-white font-semibold hover:bg-violet-800 transition"
              >
                Login
              </Link>
            </button>
        </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 min-h-0 w-full max-w-7xl mx-auto px-5 md:px-12 py-6 flex flex-col">

        {/* PAGE TITLE */}
        <div className="shrink-0 mb-6">
          <div className="flex items-center gap-2 text-violet-700 text-xs font-semibold uppercase tracking-[0.18em] mb-2">
            <Megaphone size={15} />
            Information & Updates
          </div>

          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Latest Announcements
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            Stay informed with the latest updates from your college.
          </p>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="text-center">
              <RefreshCw
                size={38}
                className="mx-auto text-violet-600 animate-spin mb-4"
              />
              <h3 className="text-lg font-semibold text-slate-800">
                Loading announcements
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Please wait a moment.
              </p>
            </div>
          </div>

        ) : error ? (
          /* ERROR */
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-md shadow-sm">
              <AlertCircle
                size={42}
                className="mx-auto text-red-500 mb-4"
              />

              <h3 className="text-xl font-bold text-slate-900">
                Unable to Load Notices
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                {error}
              </p>

              <button
                onClick={fetchNotices}
                className="mt-6 px-6 py-2.5 rounded-lg bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800 transition"
              >
                Try Again
              </button>
            </div>
          </div>

        ) : notices.length === 0 ? (
          /* EMPTY STATE */
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
              <div className="h-16 w-16 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center mx-auto mb-5">
                <Bell size={32} />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                No Notices Available
              </h3>

              <p className="text-slate-500 text-sm mt-2">
                New college announcements will appear here.
              </p>
            </div>
          </div>

        ) : (
          /* NOTICE CARD */
          <div className="flex-1 min-h-0 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

            {/* CARD HEADER */}
            <div className="shrink-0 px-6 md:px-9 py-5 border-b border-slate-100 flex items-center justify-between gap-3">

              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-violet-50 text-violet-700 flex items-center justify-center">
                  <Bell size={18} />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Official Announcement
                  </p>
                  <p className="text-xs text-slate-400">
                    Published notice
                  </p>
                </div>
              </div>

              <span className="text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-100 px-4 py-2 rounded-lg">
                {currentIndex + 1} / {notices.length}
              </span>
            </div>

            {/* CARD BODY */}
            <div className="flex-1 min-h-0 p-6 md:p-9 flex flex-col">

              {/* TITLE */}
              <div className="shrink-0">
                <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                  {currentNotice.title || currentNotice.description}
                </h3>
              </div>

              {/* METADATA */}
              <div className="shrink-0 flex flex-wrap items-center gap-3 mt-6 mb-6">

                {(Array.isArray(currentNotice.department)
                  ? currentNotice.department
                  : [currentNotice.department]
                ).filter(Boolean).map((department, index) => (
                  <span
                    key={`${typeof department === "object" ? department.name : department}-${index}`}
                    className="bg-violet-50 text-violet-800 border border-violet-100 px-3 py-1.5 rounded-lg text-xs font-semibold"
                  >
                    {typeof department === "object"
                      ? department.name
                      : department}
                  </span>
                ))}

                <div className="flex items-center gap-2 text-slate-500 text-xs">
                  <CalendarDays size={15} className="text-violet-500" />
                  {formattedDate}
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="flex-1 min-h-0 overflow-hidden border-t border-slate-100 pt-6">
                <div
                  className="notice-content text-slate-600 text-base md:text-xl leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: currentNotice.description || "",
                  }}
                />
              </div>

              {/* ATTACHMENT */}
              <div className="shrink-0 flex flex-wrap items-center justify-between gap-4 mt-4">

                {currentNotice.fileUrl ? (
                  <a
                    href={`${API_URL}${currentNotice.fileUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-violet-200 text-violet-700 text-sm font-semibold hover:bg-violet-50 transition"
                  >
                    <FileText size={17} />
                    View Attachment
                    <ArrowRight size={15} />
                  </a>
                ) : (
                  <span />
                )}

                {currentNotice.postedBy && (
                  <p className="text-xs text-slate-400">
                    Published by{" "}
                    <span className="font-semibold text-slate-700">
                      {currentNotice.postedBy}
                    </span>
                  </p>
                )}
              </div>

              {/* ROTATION TIMER */}
              <div className="shrink-0 mt-6 pt-5 border-t border-slate-100">

                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-semibold text-slate-700">
                    Next announcement
                  </span>

                  <span className="text-violet-700 font-semibold">
                    {notices.length > 1
                      ? `Switching in ${remainingTime}s`
                      : "No other announcements"}
                  </span>
                </div>

                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-600 rounded-full transition-all duration-1000"
                    style={{
                      width:
                        notices.length > 1
                          ? `${((60 - remainingTime) / 60) * 100}%`
                          : "100%",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="shrink-0 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Texas International College
          </p>

          <p className="text-xs text-slate-400">
            Official College Announcements
          </p>
        </div>
      </footer>

    </div>
  );
}

export default UserNoticeBoard;
