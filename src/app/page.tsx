"use client";

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Plus,
  ArrowUpRight,
  Package,
  Activity,
  Shield,
  Zap,
  LayoutGrid,
  Search,
  Filter,
  BarChart3,
  CalendarDays,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentUser, User } from '@/utils/auth';
import { AddAssetModal } from '@/components/Modals';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [isAddAssetOpen, setIsAddAssetOpen] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const stats = [
    { label: 'Tổng Tài Sản', value: '4,210', change: '+2.4%', icon: LayoutGrid, color: '#3b82f6', roles: ['ADMIN', 'MANAGER'] },
    { label: 'Thiết Bị Sẵn Sàng', value: '3,842', change: '91%', icon: CheckCircle2, color: '#10b981', roles: ['ADMIN', 'MANAGER', 'TECHNICIAN'] },
    { label: 'Vật Tư Sắp Hết', value: '32', change: 'Cần nhập', icon: Package, color: '#f59e0b', roles: ['ADMIN', 'NURSE', 'MANAGER'] },
    { label: 'Sự Cố Kỹ Thuật', value: '12', change: 'Khẩn cấp', icon: Activity, color: '#ef4444', roles: ['ADMIN', 'TECHNICIAN', 'MANAGER'] },
  ];

  const filteredStats = stats.filter(s => user && s.roles.includes(user.role));

  const recentActivities = [
    { id: 1, action: 'Bảo trì hoàn tất', asset: 'Máy thở Dräger V-202', dept: 'Khoa ICU', time: '2 giờ trước', status: 'completed' },
    { id: 2, action: 'Điều chuyển tài sản', asset: 'Monitor GE M-45', dept: 'Tim mạch', time: '5 giờ trước', status: 'pending' },
    { id: 3, action: 'Yêu cầu sửa chữa', asset: 'Máy X-Quang Siemens', dept: 'Chẩn đoán', time: '18 giờ trước', status: 'urgent' },
    { id: 4, action: 'Nhập kho vật tư', asset: 'Găng tay y tế (L-40)', dept: 'Kho trung tâm', time: 'Hôm qua', status: 'completed' },
  ];

  return (
    <motion.div 
      className="dash-v4-root"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <header className="dash-v4-header">
        <div className="v4-header-left">
          <motion.div 
            className="v4-status-chip"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="v4-pulse-dot"></div>
            <span>HỆ THỐNG ĐANG TRỰC TUYẾN</span>
          </motion.div>
          <h1>Chào buổi tối, <span>{user?.fullName.split(' ').pop()}</span></h1>
          <p>Hôm nay có <strong>12 yêu cầu</strong> bảo trì mới cần xử lý.</p>
        </div>
        
        <div className="v4-header-right">
          <div className="v4-search-bar card">
            <Search size={18} color="#64748b" />
            <input type="text" placeholder="Tìm kiếm nhanh..." />
          </div>
          <button className="v4-btn-action" onClick={() => setIsAddAssetOpen(true)}>
            <Plus size={20} />
            <span>ĐĂNG KÝ TÀI SẢN</span>
          </button>
        </div>
      </header>

      <section className="v4-stats-grid">
        {filteredStats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            className="v4-stat-card card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="v4-stat-icon-box" style={{ background: `${stat.color}15`, color: stat.color }}>
              <stat.icon size={28} />
            </div>
            <div className="v4-stat-data">
              <span className="v4-stat-label">{stat.label}</span>
              <div className="v4-stat-row">
                <h2 className="v4-stat-value">{stat.value}</h2>
                <div className="v4-stat-trend" style={{ background: `${stat.color}15`, color: stat.color }}>
                  <TrendingUp size={12} />
                  <span>{stat.change}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <div className="v4-main-content">
        <section className="v4-activity-panel card">
          <div className="v4-panel-header">
            <div className="v4-panel-title">
              <Zap size={20} color="#3b82f6" />
              <h3>Nhật ký vận hành</h3>
            </div>
            <button className="v4-panel-opt">Xem tất cả</button>
          </div>

          <div className="v4-activity-list">
            {recentActivities.map((activity, i) => (
              <motion.div 
                key={activity.id} 
                className="v4-activity-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className={`v4-status-line ${activity.status}`}></div>
                <div className="v4-activity-info">
                  <div className="v4-activity-top">
                    <span className="v4-activity-action">{activity.action}</span>
                    <span className="v4-activity-time">{activity.time}</span>
                  </div>
                  <p className="v4-activity-asset">{activity.asset} • <span className="v4-dept-tag">{activity.dept}</span></p>
                </div>
                <button className="v4-activity-btn"><ArrowUpRight size={18} /></button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="v4-analytics-panel card">
          <div className="v4-panel-header">
            <div className="v4-panel-title">
              <BarChart3 size={20} color="#10b981" />
              <h3>Phân tích hiệu suất</h3>
            </div>
          </div>
          
          <div className="v4-chart-sim">
            <div className="v4-chart-lines">
              {[60, 40, 90, 70, 50, 80, 65].map((h, i) => (
                <motion.div 
                  key={i} 
                  className="v4-chart-bar"
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                ></motion.div>
              ))}
            </div>
            <div className="v4-chart-legend">
              <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
            </div>
          </div>

          <div className="v4-upcoming-box card">
            <div className="v4-upcoming-icon"><CalendarDays size={20} /></div>
            <div className="v4-upcoming-info">
              <h4>Kiểm kê định kỳ Khoa Ngoại</h4>
              <p>Dự kiến: Sáng mai, 08:30</p>
            </div>
            <ChevronRight size={18} className="v4-arrow" />
          </div>
        </section>
      </div>

      <AddAssetModal isOpen={isAddAssetOpen} onClose={() => setIsAddAssetOpen(false)} />

      <style jsx>{`
        .dash-v4-root { display: flex; flex-direction: column; gap: 3.5rem; }
        
        .dash-v4-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v4-status-chip { 
          display: inline-flex; align-items: center; gap: 0.75rem; padding: 0.5rem 1.25rem;
          background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.15);
          border-radius: 100px; font-size: 0.75rem; font-weight: 800; color: #10b981;
          margin-bottom: 1.5rem; letter-spacing: 0.05em;
        }
        .v4-pulse-dot { width: 8px; height: 8px; background: #10b981; border-radius: 50%; animation: v4-pulse 2s infinite; }
        @keyframes v4-pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }

        .v4-header-left h1 { font-size: 3rem; font-weight: 800; color: #1e293b; margin-bottom: 0.5rem; letter-spacing: -0.04em; }
        .v4-header-left h1 span { color: #3b82f6; }
        .v4-header-left p { font-size: 1.2rem; color: #64748b; }

        .v4-header-right { display: flex; gap: 1.25rem; align-items: center; }
        .v4-search-bar { display: flex; align-items: center; gap: 1rem; padding: 0 1.5rem; height: 56px; border-radius: 18px; width: 300px; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.03); }
        .v4-search-bar input { background: none; border: none; color: #1e293b; outline: none; width: 100%; font-size: 0.95rem; }
        
        .v4-btn-action { 
          height: 56px; padding: 0 2.5rem; border-radius: 18px; background: #3b82f6; color: #fff;
          font-weight: 800; font-size: 1rem; display: flex; align-items: center; gap: 1rem;
          box-shadow: 0 15px 30px rgba(59, 130, 246, 0.25); transition: 0.4s; border: none; cursor: pointer;
        }
        .v4-btn-action:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4); }

        .v4-stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
        .v4-stat-card { 
          padding: 2.5rem; border-radius: 36px; display: flex; flex-direction: column; gap: 2rem;
          background: #fff; border: 1px solid #f1f5f9;
        }
        .v4-stat-icon-box { width: 60px; height: 60px; border-radius: 18px; display: flex; align-items: center; justify-content: center; }
        .v4-stat-label { font-size: 0.95rem; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
        .v4-stat-row { display: flex; justify-content: space-between; align-items: flex-end; }
        .v4-stat-value { font-size: 3.5rem; font-weight: 800; line-height: 1; letter-spacing: -0.05em; color: #1e293b; }
        .v4-stat-trend { display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; font-weight: 800; padding: 0.35rem 0.75rem; border-radius: 100px; }

        .v4-main-content { display: grid; grid-template-columns: 1.4fr 1fr; gap: 1.5rem; }
        .v4-panel-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; }
        .v4-panel-title { display: flex; align-items: center; gap: 1rem; }
        .v4-panel-title h3 { font-size: 1.4rem; font-weight: 800; color: #1e293b; }
        .v4-panel-opt { background: none; border: none; color: #3b82f6; font-weight: 800; font-size: 0.9rem; cursor: pointer; }

        .v4-activity-panel { padding: 3rem; border-radius: 40px; background: #fff; }
        .v4-activity-list { display: flex; flex-direction: column; gap: 1rem; }
        .v4-activity-item { 
          display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem;
          background: #f8fafc; border-radius: 24px; transition: 0.3s; border: 1px solid transparent;
        }
        .v4-activity-item:hover { background: #fff; border-color: #3b82f6; transform: scale(1.02); box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .v4-status-line { width: 4px; height: 30px; border-radius: 100px; }
        .v4-status-line.completed { background: #10b981; }
        .v4-status-line.pending { background: #f59e0b; }
        .v4-status-line.urgent { background: #ef4444; }
        
        .v4-activity-info { flex: 1; }
        .v4-activity-top { display: flex; justify-content: space-between; margin-bottom: 0.25rem; }
        .v4-activity-action { font-weight: 700; font-size: 1.1rem; color: #1e293b; }
        .v4-activity-time { font-size: 0.8rem; color: #64748b; font-weight: 600; }
        .v4-activity-asset { font-size: 0.95rem; color: #64748b; font-weight: 500; }
        .v4-dept-tag { color: #3b82f6; font-weight: 700; }
        .v4-activity-btn { background: none; border: none; color: #94a3b8; transition: 0.3s; cursor: pointer; }
        .v4-activity-item:hover .v4-activity-btn { color: #3b82f6; }

        .v4-analytics-panel { padding: 3rem; border-radius: 40px; display: flex; flex-direction: column; background: #fff; }
        .v4-chart-sim { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; gap: 1.5rem; margin-bottom: 2.5rem; }
        .v4-chart-lines { display: flex; align-items: flex-end; justify-content: space-between; height: 180px; padding: 0 1rem; }
        .v4-chart-bar { width: 24px; background: #3b82f6; border-radius: 6px 6px 2px 2px; opacity: 0.8; }
        .v4-chart-legend { display: flex; justify-content: space-between; padding: 0 0.5rem; font-size: 0.75rem; color: #64748b; font-weight: 800; }
        
        .v4-upcoming-box { 
          padding: 1.5rem; border-radius: 24px; display: flex; align-items: center; gap: 1.25rem;
          background: #eff6ff; border: 1px solid #dbeafe;
        }
        .v4-upcoming-icon { width: 44px; height: 44px; border-radius: 12px; background: #3b82f6; color: #fff; display: flex; align-items: center; justify-content: center; }
        .v4-upcoming-info h4 { font-size: 0.95rem; font-weight: 700; color: #1e293b; margin-bottom: 2px; }
        .v4-upcoming-info p { font-size: 0.8rem; color: #64748b; font-weight: 600; }
        .v4-arrow { margin-left: auto; color: #3b82f6; }

        @media (max-width: 1400px) { .v4-main-content { grid-template-columns: 1fr; } }
      `}</style>
    </motion.div>
  );
}
