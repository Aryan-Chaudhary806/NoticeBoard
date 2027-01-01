
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Bell,
  CalendarDays,
  AlertCircle,
  RefreshCw,
  FileText,
  Megaphone,
  X,
} from "lucide-react";

const API_URL = "http://10.10.49.87:8081";

function UserNoticeBoard() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingTime, setRemainingTime] = useState(60);
  const [showPdf, setShowPdf] = useState(false);

  // Get PDF URL
  const getPdfUrl = (notice) => {
    const file =
      notice?.fileUrl ||
      notice?.attachmentUrl ||
      notice?.filePath ||
      notice?.attachment?.url;

    if (!file) return null;

    return file.startsWith("http")
      ? file
      : `${API_URL}${file.startsWith("/") ? "" : "/"}${file}`;
  };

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

      console.log("Notices received:", data);
      console.log("First notice:", data[0]);
      console.log("PDF URL:", data[0]?.fileUrl);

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

  // Automatically switch notices
  useEffect(() => {
    if (notices.length <= 1) return;

    const hasPdf = Boolean(getPdfUrl(notices[currentIndex]));
    const duration = hasPdf ? 20000 : 10000;

    const interval = setTimeout(() => {
      setCurrentIndex((previous) =>
        (previous + 1) % notices.length
      );
    }, duration);

    return () => clearTimeout(interval);
  }, [notices, currentIndex]);

  // Countdown timer
  useEffect(() => {
    if (notices.length === 0) return;

    const hasPdf = Boolean(getPdfUrl(notices[currentIndex]));
    const duration = hasPdf ? 20 : 10;

    setRemainingTime(duration);

    const timer = setInterval(() => {
      setRemainingTime((previous) =>
        previous <= 1 ? duration : previous - 1
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [notices, currentIndex]);

  // Automatically display PDF after 10 seconds
  useEffect(() => {
    const fileUrl = getPdfUrl(notices[currentIndex]);

    setShowPdf(false);

    if (!fileUrl) return;

    const openTimer = setTimeout(() => {
      setShowPdf(true);
    }, 10000);

    const closeTimer = setTimeout(() => {
      setShowPdf(false);
    }, 20000);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
    };
  }, [notices, currentIndex]);

  const currentNotice = notices[currentIndex];

  const formattedDate = currentNotice?.date
    ? new Date(currentNotice.date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#10091d] text-[#f8f4ff] relative overflow-hidden">

      {/* BACKGROUND GLOW EFFECTS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[550px] h-[550px] bg-purple-700/10 blur-[130px] rounded-full" />
        <div className="absolute top-[45%] -left-48 w-[500px] h-[500px] bg-violet-700/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-pink-600/5 blur-[120px] rounded-full" />
      </div>

      {/* HEADER */}
      <header className="h-[90px] shrink-0 bg-[#1b102b]/95 border-b border-amber-400/20 shadow-[0_5px_30px_rgba(0,0,0,0.3)] relative z-10">

        <div className="w-full h-full px-8 lg:px-12 flex items-center justify-between">

          {/* LOGO AND COLLEGE NAME */}
          <div className="flex items-center gap-4">

            <div className="h-12 w-12 flex items-center justify-center rounded-xl">

              <img
                src="/logo.png"
                alt="Texas International College Logo"
                className="w-[55px] h-[55px] object-contain shrink-0"
              />

            </div>

            <div>
              <h1 className="text-lg md:text-2xl font-bold tracking-tight text-white">
                Texas International College
              </h1>

              <p className="text-xs md:text-sm text-[#b9accb] mt-0.5">
                Official Notice Board
              </p>
            </div>

          </div>

          {/* LOGIN BUTTON */}
          <div className="header-actions">

            <Link
              to="/login"
              className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-violet-700 via-purple-600 to-pink-600 text-white font-semibold border border-amber-400/70 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.45)] hover:brightness-110 transition-all duration-300"
            >
              Login
            </Link>

          </div>

        </div>

      </header>

      {/* MAIN CONTENT */}
      <main
        className="flex-1 w-full max-w-none px-8 lg:px-12 py-8 flex flex-col relative z-[1]"
        style={{
          background: `
            radial-gradient(ellipse at 85% 35%, rgba(128, 35, 120, 0.15), transparent 45%),
            radial-gradient(ellipse at 10% 85%, rgba(91, 35, 160, 0.18), transparent 45%),
            transparent
          `
        }}
      >

        {/* PAGE TITLE */}
        <div className="shrink-0 mb-6">

          <div className="flex items-center gap-2 text-[#e879b5] text-xs font-semibold uppercase tracking-[0.18em] mb-2">

            <Megaphone size={15} />

            Information & Updates

          </div>

          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#f8f4ff]">
            Latest Announcements
          </h2>

          <p className="text-[#b9accb] text-sm mt-1">
            Stay informed with the latest updates from your college.
          </p>

        </div>

        {/* LOADING STATE */}
        {loading ? (

          <div className="flex-1 min-h-0 flex items-center justify-center">

            <div className="text-center">

              <RefreshCw
                size={42}
                className="mx-auto text-violet-500 animate-spin mb-4"
              />

              <h3 className="text-lg font-semibold text-[#f8f4ff]">
                Loading announcements
              </h3>

              <p className="text-sm text-[#b9accb] mt-1">
                Please wait a moment.
              </p>

            </div>

          </div>

        ) : error ? (

          /* ERROR STATE */
          <div className="flex-1 min-h-0 flex items-center justify-center">

            <div className="w-full max-w-2xl min-h-[240px] bg-[#211331]/90 border border-amber-400/20 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-[0_10px_40px_rgba(0,0,0,0.3)]">

              <AlertCircle
                size={42}
                className="mx-auto text-pink-500 mb-4"
              />

              <h3 className="text-xl font-bold text-[#f8f4ff]">
                Unable to Load Notices
              </h3>

              <p className="text-sm text-[#b9accb] mt-2">
                {error}
              </p>

              <button
                onClick={fetchNotices}
                className="mt-6 px-6 py-2.5 rounded-lg bg-gradient-to-r from-violet-700 to-pink-600 text-white text-sm font-semibold border border-amber-400/30 shadow-lg hover:brightness-110 transition"
              >
                Try Again
              </button>

            </div>

          </div>

        ) : notices.length === 0 ? (

          /* EMPTY STATE */
          <div className="flex-1 min-h-0 flex items-center justify-center">

            <div className="w-full max-w-2xl min-h-[240px] bg-[#211331]/90 border border-amber-400/20 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-[0_10px_40px_rgba(0,0,0,0.3)]">

              <div className="h-16 w-16 rounded-2xl bg-violet-500/15 border border-violet-400/20 text-violet-300 flex items-center justify-center mx-auto mb-5">

                <Bell size={32} />

              </div>

              <h3 className="text-2xl font-bold text-[#f8f4ff]">
                No Notices Available
              </h3>

              <p className="text-[#b9accb] text-sm mt-2">
                New college announcements will appear here.
              </p>

            </div>

          </div>

        ) : (

          /* NOTICE CARD */
          <div className="flex-1 min-h-0 flex flex-col bg-gradient-to-br from-[#211331] via-[#1c102b] to-[#241333] rounded-2xl border border-amber-400/25 shadow-[0_10px_40px_rgba(0,0,0,0.35)] overflow-hidden">

            {/* CARD HEADER */}
            <div className="shrink-0 px-6 md:px-9 py-5 border-b border-violet-400/15 flex items-center justify-between gap-3">

              <div className="flex items-center gap-3">

                <div className="h-9 w-9 rounded-lg bg-violet-600/20 text-violet-300 border border-violet-400/20 flex items-center justify-center">

                  <Bell size={18} />

                </div>

                <div>

                  <p className="text-sm font-bold text-[#f8f4ff]">
                    Official Announcement
                  </p>

                  <p className="text-xs text-[#a99ab9]">
                    Published notice
                  </p>

                </div>

              </div>

              {/* NOTICE COUNTER */}
              <span className="text-xs font-semibold text-[#f4c66a] bg-amber-400/10 border border-amber-400/30 px-4 py-2 rounded-lg">

                {currentIndex + 1} / {notices.length}

              </span>

            </div>

            {/* CARD BODY */}
            <div className="flex-1 min-h-0 p-6 md:p-9 flex flex-col">

              {/* NOTICE TITLE */}
              <div className="shrink-0">

                <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-[#f8f4ff] leading-tight">

                  {currentNotice.title || currentNotice.description}

                </h3>

              </div>

              {/* NOTICE METADATA */}
              <div className="shrink-0 flex flex-wrap items-center gap-3 mt-6 mb-6">

                {(Array.isArray(currentNotice.department)
                  ? currentNotice.department
                  : [currentNotice.department]
                )
                  .filter(Boolean)
                  .map((department, index) => (

                    <span
                      key={`${typeof department === "object" ? department.name : department}-${index}`}
                      className="bg-violet-500/15 text-violet-200 border border-violet-400/25 px-3 py-1.5 rounded-lg text-xs font-semibold"
                    >

                      {typeof department === "object"
                        ? department.name
                        : department}

                    </span>

                  ))}

                <div className="flex items-center gap-2 text-[#b9accb] text-xs">

                  <CalendarDays
                    size={15}
                    className="text-amber-400"
                  />

                  {formattedDate}

                </div>

              </div>

              {/* NOTICE DESCRIPTION */}
              <div className="flex-1 min-h-0 overflow-hidden border-t border-violet-400/15 pt-6">

                <div
                  className="notice-content text-[#d6c9e5] text-base md:text-xl leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: currentNotice.description || "",
                  }}
                />

              </div>

              {/* PUBLISHED BY */}
              <div className="shrink-0 flex justify-end mt-4">

                {currentNotice.postedBy && (

                  <p className="text-xs text-[#a99ab9]">

                    Published by{" "}

                    <span className="font-semibold text-[#e9d5ff]">
                      {currentNotice.postedBy}
                    </span>

                  </p>

                )}

              </div>

              {/* ROTATION TIMER */}
              <div className="shrink-0 mt-6 pt-5 border-t border-violet-400/15">

                <div className="flex items-center justify-between text-xs mb-3">

                  <span className="font-semibold text-[#d6c9e5]">
                    Next announcement
                  </span>

                  <span className="text-[#f4c66a] font-semibold">

                    {notices.length > 1
                      ? `Switching in ${remainingTime}s`
                      : "No other announcements"}

                  </span>

                </div>

                {/* PROGRESS BAR */}
                <div className="h-1.5 w-full bg-[#392449] rounded-full overflow-hidden">

                  <div
                    className="h-full bg-gradient-to-r from-violet-600 via-pink-500 to-amber-400 rounded-full transition-all duration-1000"
                    style={{
                      width:
                        notices.length > 1
                          ? `${
                              (
                                (
                                  (getPdfUrl(currentNotice) ? 20 : 10) -
                                  remainingTime
                                ) /
                                (getPdfUrl(currentNotice) ? 20 : 10)
                              ) * 100
                            }%`
                          : "100%",
                    }}
                  />

                </div>

              </div>

            </div>

          </div>

        )}

        {/* AUTOMATIC PDF VIEWER */}
        {showPdf && getPdfUrl(currentNotice) && (

          <div className="fixed inset-0 z-[100] bg-[#10091d] flex flex-col">

            {/* PDF HEADER */}
            <div className="h-16 shrink-0 bg-[#1b102b] border-b border-amber-400/20 text-white px-6 flex items-center justify-between shadow-lg">

              <div className="flex items-center gap-3">

                <FileText size={22} className="text-amber-400" />

                <h2 className="font-semibold">
                  Notice Attachment
                </h2>

              </div>

              <button
                onClick={() => setShowPdf(false)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-700 to-pink-600 border border-amber-400/30 hover:brightness-110 transition"
              >

                <X size={18} />

                Close PDF

              </button>

            </div>

            {/* PDF CONTENT */}
            <iframe
              key={getPdfUrl(currentNotice)}
              src={getPdfUrl(currentNotice)}
              title="Notice PDF"
              className="flex-1 w-full bg-white border-none"
            />

          </div>

        )}

      </main>

      {/* FOOTER */}
      <footer className="min-h-[55px] shrink-0 bg-[#1b102b] border-t border-amber-400/20 relative z-10">

        <div className="w-full min-h-[55px] px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-2">

          <p className="text-xs text-[#a99ab9]">
            © {new Date().getFullYear()} Texas International College
          </p>

          <p className="text-xs text-[#a99ab9]">
            Official College Announcements
          </p>

        </div>

      </footer>

    </div>
  );
}

export default UserNoticeBoard;
