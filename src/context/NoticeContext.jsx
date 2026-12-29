
import { createContext, useContext, useState } from "react";

const NoticeContext = createContext(null);

export function NoticeProvider({ children }) {
  const [notices, setNotices] = useState([]);

  const addNotice = (notice) => {
    setNotices((prev) => [...prev, notice]);
  };

  const publishNotice = (id) => {
    setNotices((prev) =>
      prev.map((notice) =>
        notice.id === id ? { ...notice, status: "Published" } : notice
      )
    );
  };

  const deleteNotice = (id) => {
    setNotices((prev) => prev.filter((notice) => notice.id !== id));
  };

  return (
    <NoticeContext.Provider
      value={{ notices, addNotice, publishNotice, deleteNotice }}
    >
      {children}
    </NoticeContext.Provider>
  );
}

export function useNotices() {
  const context = useContext(NoticeContext);

  if (!context) {
    throw new Error("useNotices must be used inside a NoticeProvider");
  }

  return context;
}
