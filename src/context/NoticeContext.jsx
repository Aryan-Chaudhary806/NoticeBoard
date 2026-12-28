
import { createContext, useContext, useState } from "react";

const NoticeContext = createContext();

const initialNotices = [
  {
    id: "N001",
    title: "Final Examination Routine",
    department: ["CSIT", "BCA"],
    date: "2026-12-20",
    content:
      "The final examination routine for CSIT and BCA students has been published. Students are requested to check the examination schedule and prepare accordingly.",
    status: "Pending",
  },
  {
    id: "N002",
    title: "Project Submission Deadline",
    department: ["CSIT"],
    date: "2026-12-18",
    content:
      "All CSIT students must submit their final year project reports before the announced deadline.",
    status: "Verified",
  },
  {
    id: "N003",
    title: "College Annual Program",
    department: ["BCA", "BIM", "BBS"],
    date: "2026-12-15",
    content:
      "The college annual program will be organized on the college premises. All departments are invited to participate.",
    status: "Pending",
  },
  {
    id: "N004",
    title: "Library Notice",
    department: ["All Departments"],
    date: "2026-12-12",
    content:
      "Students are informed that the college library will follow the updated operating schedule.",
    status: "Verified",
  },
];

export function NoticeProvider({ children }) {
  const [notices, setNotices] = useState(initialNotices);

  const addNotice = (notice) => {
    const newNotice = {
      ...notice,
      id: `N${String(Date.now()).slice(-6)}`,
    };

    setNotices((previous) => [newNotice, ...previous]);
  };

  const publishNotice = (id) => {
    setNotices((previous) =>
      previous.map((notice) =>
        notice.id === id
          ? { ...notice, status: "Verified" }
          : notice
      )
    );
  };

  const deleteNotice = (id) => {
    setNotices((previous) =>
      previous.filter((notice) => notice.id !== id)
    );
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
  return useContext(NoticeContext);
}
