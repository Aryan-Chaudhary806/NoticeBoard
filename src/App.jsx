
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { NoticeProvider } from "./context/NoticeContext";

import UserNoticeBoard from "./pages/users/UserNoticeBoard";

import Home from "./pages/home/home";
import Login from "./pages/auth/login";
import DashboardLayout from "./components/layout/DashboardLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PublishNotice from "./pages/admin/PublishNotice";
import BODReports from "./pages/admin/BODReports";
import NoticeViewer from "./pages/admin/NoticeViewer";

import BODLayout from "./components/bod/BODLayout";
import BODDashboard from "./pages/bod/BODDashboard";
import ReviewNotices from "./pages/bod/ReviewNotices";
import SubmitReport from "./pages/bod/SubmitReport";


function App() {
  return (
    <BrowserRouter>
      <NoticeProvider>
        <Routes>
           <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/home"
            element={<Home />}
          />

          <Route
           path="/login"
           element={<Login />}
          />  

          <Route
            path="/admin"
            element={
              <DashboardLayout>
                <AdminDashboard />
              </DashboardLayout>
            }
          />

          <Route
            path="/admin/publish"
            element={
              <DashboardLayout>
                <PublishNotice />
              </DashboardLayout>
            }
          />
         
          <Route
            path="/admin/reports"
            element={
              <DashboardLayout>
                <BODReports />
              </DashboardLayout>
            }
          />

          <Route
            path="/admin/notices"
            element={
              <DashboardLayout>
                <NoticeViewer />
              </DashboardLayout>
            }
          />

          <Route
            path="/bod"
            element={
              <BODLayout>
                <BODDashboard />
              </BODLayout>
            }
          />

          <Route
            path="/bod/notices"
            element={
              <BODLayout>
                <ReviewNotices />
              </BODLayout>
            }
          />

          <Route
            path="/bod/reports"
            element={
              <BODLayout>
                <SubmitReport />
              </BODLayout>
            }
          />
          <Route path="/users" element={<UserNoticeBoard />} />
        </Routes>
      </NoticeProvider>
    </BrowserRouter>
  );
}

export default App;
