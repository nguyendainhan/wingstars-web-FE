import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { UserProvider } from './context/UserContext';
import PointsPage from './pages/PointsPage';
import UsersPage from './pages/UsersPage'; // <-- Đã import UsersPage thật từ file riêng vào đây!

// --- Các trang nháp để test Sidebar ---
const NewsPage = () => (
  <div className="bg-white p-8 rounded-[20px] shadow-sm border border-gray-50 h-full flex items-center justify-center">
    <h2 className="text-2xl font-bold text-gray-400">Trang Tin Tức (新聞) - Đang xây dựng...</h2>
  </div>
);

const ProductsPage = () => (
  <div className="bg-white p-8 rounded-[20px] shadow-sm border border-gray-50 h-full flex items-center justify-center">
    <h2 className="text-2xl font-bold text-gray-400">Trang Sản Phẩm (商品) - Đang xây dựng...</h2>
  </div>
);

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          {/* Route Public: Ai cũng vào được (Trang Login) */}
          <Route path="/login" element={<LoginPage />} />

          {/* Route Private: Bọc qua ProtectedRoute để gác cổng */}
          <Route element={<ProtectedRoute />}>
            
            {/* AdminLayout là khung chứa Sidebar & Header */}
            <Route path="/" element={<AdminLayout />}>
              
              {/* Các trang con nằm bên trong Layout */}
              <Route index element={<UsersPage />} />
              <Route path="news" element={<NewsPage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="points" element={<PointsPage />} />
              
              {/* Nếu truy cập URL không tồn tại, gom hết về trang chủ */}
              <Route path="*" element={<UsersPage />} />
            </Route>
            
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;