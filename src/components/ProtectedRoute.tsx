import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute() {
  // Giả lập việc check Token lưu trong localStorage (tương đương SharedPreferences)
  // Thực tế sau này bạn sẽ check token thật từ backend trả về
  const isAuthenticated = localStorage.getItem('wingstars_token');

  // Nếu chưa đăng nhập, đá văng về route /login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Nếu đã đăng nhập, cho phép đi tiếp vào các trang bên trong (Outlet)
  return <Outlet />;
}