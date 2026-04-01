import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Giả lập logic kiểm tra API: Tên admin, pass 123456
    if (username === 'admin' && password === '123456') {
      // Lưu token giả vào localStorage để "Người gác cổng" cho qua
      localStorage.setItem('wingstars_token', 'fake-jwt-token-123');
      
      // Chuyển hướng vào trang chủ Dashboard
      navigate('/');
    } else {
      alert('Sai tài khoản hoặc mật khẩu! (Hãy thử admin / 123456)');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBFC] flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text">
            Wing Star TSG
          </h1>
          <p className="text-gray-500 mt-2 text-sm">Đăng nhập hệ thống quản trị</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tài khoản</label>
            <input 
              required 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 text-sm" 
              placeholder="Nhập 'admin'" 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
            <input 
              required 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 text-sm" 
              placeholder="Nhập '123456'" 
            />
          </div>
          
          <button 
            type="submit" 
            className="mt-4 w-full bg-[#FF9FB8] hover:bg-[#FF6B93] text-white font-medium py-2.5 rounded-xl transition-colors shadow-sm"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}