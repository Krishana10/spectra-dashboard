import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import AppRoutes from "./Routes";

export default function App() {
  return (
    <div className="flex min-h-screen bg-[#0B0E17] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6 overflow-auto">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
}
