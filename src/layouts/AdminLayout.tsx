import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function AdminLayout() {
  return (
    <div className="flex h-screen bg-[#FDFBFC] font-sans">
      <Sidebar />

      {/* Main Content Area - Bên phải */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Vùng chứa nội dung động (Hoạt động giống hệt <router-view> bên Vue) */}
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}