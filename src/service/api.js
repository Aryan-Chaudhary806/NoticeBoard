const API_BASE_URL = "http://10.10.49.87:8081";

export const API_ENDPOINTS = {
  departments: `${API_BASE_URL}/api/departments`,
  notices: `${API_BASE_URL}/api/viewers/notices`,
  publishNotice: `${API_BASE_URL}/api/admin/notices`,

  login: `${API_BASE_URL}/api/auth/login`,

  report: `${API_BASE_URL}/api/bod/reports`,
  retrieve: `${API_BASE_URL}/api/admin/reports`,

  fileRetrieve: (id) =>
    `${API_BASE_URL}/api/admin/reports/${id}/file`,

  updateReportStatus: (id) =>
    `${API_BASE_URL}/api/admin/reports/${id}`,
};

export default API_BASE_URL;