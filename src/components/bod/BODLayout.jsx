
import BODSidebar from "./BODSidebar";
import BODHeader from "./BODHeader";

function BODLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <BODSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <BODHeader />

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default BODLayout;
