
import { useEffect, useState } from "react";
import { useNotices } from "../../context/NoticeContext";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Bell,
  CalendarDays,
} from "lucide-react";

function Home() {
   const navigate = useNavigate();
  const { notices } = useNotices();

  // Get only published notices
  const publishedNotices = [...notices]
    .filter((notice) => notice.status === "Verified")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingTime, setRemainingTime] = useState(60);

  // Reset when the number of published notices changes
  useEffect(() => {
    setCurrentIndex(0);
    setRemainingTime(60);
  }, [publishedNotices.length]);

  // Automatically switch notice every 60 seconds
  useEffect(() => {
    if (publishedNotices.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((previous) =>
        (previous + 1) % publishedNotices.length
      );

      setRemainingTime(60);
    }, 60000);

    return () => clearInterval(interval);
  }, [publishedNotices.length]);

  // Countdown timer
  useEffect(() => {
    if (publishedNotices.length <= 1) return;

    const timer = setInterval(() => {
      setRemainingTime((previous) =>
        previous <= 1 ? 60 : previous - 1
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [publishedNotices.length, currentIndex]);

  const currentNotice = publishedNotices[currentIndex];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* Header */}
      <header className="bg-green-950 text-white px-10 py-6 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <GraduationCap size={42} />

          <div>
            <h1 className="text-3xl font-bold">
              COLLEGE NOTICE BOARD
            </h1>
            <p className="text-green-200">
              Official College Announcements
            </p>
          </div>
        </div>

        <div className="header-actions">
          <button
           className="login-btn"
           onClick={() => navigate("/login")}
          >
            Login
        </button>
    </div>
        
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-10">

        {publishedNotices.length === 0 ? (
          <div className="text-center">
            <Bell size={70} className="mx-auto text-gray-400 mb-5" />

            <h2 className="text-4xl font-bold text-gray-700">
              No Notices Available
            </h2>

            <p className="text-gray-500 mt-3 text-xl">
              Please check back later.
            </p>
          </div>
        ) : (
          <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl p-12">

            <div className="flex justify-between items-center mb-8">
              <span className="bg-green-100 text-green-800 px-5 py-2 rounded-full font-bold">
                PUBLISHED NOTICE
              </span>

              <span className="text-gray-500">
                NOTICE {currentIndex + 1} OF {publishedNotices.length}
              </span>
            </div>

            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              {currentNotice.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              {(Array.isArray(currentNotice.department)
                ? currentNotice.department
                : [currentNotice.department]
              ).map((department) => (
                <span
                  key={department}
                  className="bg-blue-100 text-blue-800 px-5 py-2 rounded-full font-semibold"
                >
                  {department}
                </span>
              ))}

              <div className="flex items-center gap-2 text-gray-500">
                <CalendarDays size={20} />
                {currentNotice.date}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <div
                className="notice-content text-gray-700 text-2xl leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: currentNotice.content || "",
                }}
              />
            </div>

            {/* Countdown */}
            <div className="mt-12 pt-6 border-t border-gray-200">
              <div className="flex justify-between text-gray-500 mb-3">
                <span>Next notice</span>

                <span>
                  {publishedNotices.length > 1
                    ? `Switching in ${remainingTime}s`
                    : "Only one published notice"}
                </span>
              </div>

              <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-green-600 h-full transition-all duration-1000"
                  style={{
                    width:
                      publishedNotices.length > 1
                        ? `${((60 - remainingTime) / 60) * 100}%`
                        : "100%",
                  }}
                />
              </div>
            </div>

          </div>
        )}
      </main>

    </div>
  );
}

export default Home;
