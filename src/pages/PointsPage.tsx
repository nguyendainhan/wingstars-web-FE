import { useState } from 'react';
import { useUsers } from '../context/UserContext';
import { Gift, TrendingUp, Users, ArrowUpRight } from 'lucide-react';

export default function PointsPage() {
  const { usersList, updatePoints } = useUsers();
  
  // State cho form cộng điểm nhanh
  const [selectedUserId, setSelectedUserId] = useState<number>(usersList[0]?.id || 0);
  const [pointAmount, setPointAmount] = useState<number>(10);

  // Tính toán số liệu thống kê từ usersList
  const totalPoints = usersList.reduce((sum, user) => sum + user.points, 0);
  const topUser = [...usersList].sort((a, b) => b.points - a.points)[0];

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Thẻ thống kê (Stats Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 flex items-center gap-4">
          <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500">
            <Gift size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Tổng điểm hệ thống</p>
            <p className="text-2xl font-bold text-gray-800">{totalPoints}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Đại gia nhiều điểm nhất</p>
            <p className="text-xl font-bold text-gray-800">{topUser?.displayName || 'N/A'}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">User tích cực nhất</p>
            <p className="text-xl font-bold text-gray-800">14 Active</p>
          </div>
        </div>
      </div>

      {/* 2. Form Cộng/Trừ Điểm nhanh */}
      <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-50 max-w-2xl">
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <ArrowUpRight className="text-pink-400" />
          Thao tác cấp phát điểm thưởng
        </h3>
        
        <div className="grid grid-cols-1 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">Chọn người nhận</label>
            <select 
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:border-pink-300 text-sm"
            >
              {usersList.map(user => (
                <option key={user.id} value={user.id}>
                  {user.displayName} ({user.username}) - Hiện có: {user.points}đ
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">Số lượng điểm</label>
            <input 
              type="number"
              value={pointAmount}
              onChange={(e) => setPointAmount(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:border-pink-300 text-sm"
            />
          </div>

          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => updatePoints(selectedUserId, pointAmount)}
              className="flex-1 bg-[#FF9FB8] hover:bg-[#FF6B93] text-white font-bold py-3.5 rounded-2xl transition-all shadow-sm"
            >
              Cộng điểm (Hack Bonus)
            </button>
            <button 
              onClick={() => updatePoints(selectedUserId, -pointAmount)}
              className="flex-1 bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 font-bold py-3.5 rounded-2xl transition-all"
            >
              Trừ bớt điểm
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400 italic">
        * Mọi thao tác thay đổi ở đây sẽ được cập nhật trực tiếp vào cột "Points" trong danh sách Người dùng.
      </p>
    </div>
  );
}