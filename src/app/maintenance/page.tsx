"use client";

import React, { useState, useEffect } from 'react';
import { 
  Wrench, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Search, 
  Filter,
  Calendar,
  Tool,
  User,
  History,
  Zap,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentUser, User as UserType } from '@/utils/auth';
import { MaintenanceTicketModal } from '@/components/Modals';

const mockTickets = [
  { id: 'TKT-2026-001', asset: 'Dräger Savina 300', code: 'ME-ICU-0001', issue: 'Chỉ số áp suất không ổn định khi vận hành', severity: 'Cao', status: 'Đang sửa', technician: 'Nguyễn Văn A', openedAt: '2026-05-12 08:30' },
  { id: 'TKT-2026-002', asset: 'Máy X-Ray Siemens', code: 'ME-RAD-0045', issue: 'Lỗi bộ phát tia, cần kiểm tra bo mạch', severity: 'Nghiêm trọng', status: 'Chờ duyệt', technician: 'Chưa phân công', openedAt: '2026-05-11 14:20' },
  { id: 'TKT-2026-003', asset: 'Monitor GE M-45', code: 'ME-OR-0123', status: 'Hoàn thành', severity: 'Thấp', issue: 'Thay thế cảm biến SpO2 định kỳ', technician: 'Trần Minh B', openedAt: '2026-05-10 09:15' },
  { id: 'TKT-2026-004', asset: 'Workstation HP Z4', code: 'IT-PC-124', status: 'Đang sửa', severity: 'Trung bình', issue: 'Lỗi phần mềm chẩn đoán, không khởi động', technician: 'Phạm Thành C', openedAt: '2026-05-09 16:45' },
];

export default function MaintenancePage() {
  const [user, setUser] = useState<UserType | null>(null);
  const [activeTab, setActiveTab] = useState('tickets');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Đang sửa': return { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' };
      case 'Hoàn thành': return { color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' };
      case 'Chờ duyệt': return { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' };
      default: return { color: '#64748b', bg: '#f1f5f9' };
    }
  };

  const getSeverityStyle = (sev: string) => {
    switch(sev) {
      case 'Nghiêm trọng': return '#ef4444';
      case 'Cao': return '#f87171';
      case 'Trung bình': return '#f59e0b';
      default: return '#3b82f6';
    }
  };

  return (
    <motion.div 
      className="page-v3-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <header className="page-v3-header">
        <div className="header-v3-left">
          <div className="v3-breadcrumb">Hệ thống / Kỹ thuật & Bảo trì</div>
          <h1>Trung Tâm Xử Lý Sự Cố</h1>
        </div>
        <div className="header-v3-right">
          <button className="btn-v3-outline">
            <History size={18} />
            <span>LỊCH SỬ SỬA CHỮA</span>
          </button>
          <button className="btn-v3-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={20} />
            <span>TẠO PHIẾU SỬA CHỮA</span>
          </button>
        </div>
      </header>

      <div className="maintenance-v3-tabs">
        <button 
          className={`v3-tab ${activeTab === 'tickets' ? 'active' : ''}`}
          onClick={() => setActiveTab('tickets')}
        >
          <Zap size={18} />
          <span>Phiếu Đang Xử Lý</span>
        </button>
        <button 
          className={`v3-tab ${activeTab === 'schedule' ? 'active' : ''}`}
          onClick={() => setActiveTab('schedule')}
        >
          <Calendar size={18} />
          <span>Lịch Bảo Trì Định Kỳ</span>
        </button>
      </div>

      <section className="filter-v3-bar card">
        <div className="search-v3-box-main">
          <Search size={18} color="#64748b" />
          <input 
            type="text" 
            placeholder="Tìm theo mã phiếu, tài sản hoặc kỹ thuật viên..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn-filter-v3"><Filter size={18} /> Lọc kết quả</button>
      </section>

      <div className="tickets-v3-list">
        {mockTickets.map((tkt, i) => {
          const status = getStatusStyle(tkt.status);
          return (
            <motion.div 
              key={tkt.id}
              className="ticket-v3-card card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="t-v3-left">
                <div className="t-v3-id">{tkt.id}</div>
                <div className="t-v3-severity" style={{ background: `${getSeverityStyle(tkt.severity)}15`, color: getSeverityStyle(tkt.severity) }}>
                  {tkt.severity}
                </div>
              </div>

              <div className="t-v3-mid">
                <div className="t-v3-asset">
                  <Wrench size={16} color="#3b82f6" />
                  <h4>{tkt.asset}</h4>
                  <span className="t-v3-code">{tkt.code}</span>
                </div>
                <p className="t-v3-issue">{tkt.issue}</p>
                <div className="t-v3-meta">
                  <User size={14} /> <span>{tkt.technician}</span>
                  <Clock size={14} /> <span>{tkt.openedAt}</span>
                </div>
              </div>

              <div className="t-v3-right">
                <div className="t-v3-status" style={{ background: status.bg, color: status.color }}>
                  {tkt.status === 'Đang sửa' && <div className="pulse-dot-v3"></div>}
                  <span>{tkt.status}</span>
                </div>
                <button className="btn-v3-details">Chi tiết <ChevronRight size={16} /></button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <MaintenanceTicketModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <style jsx>{`
        .page-v3-container { display: flex; flex-direction: column; gap: 2.5rem; }
        .page-v3-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v3-breadcrumb { font-size: 0.75rem; text-transform: uppercase; color: #3b82f6; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .page-v3-header h1 { font-size: 2.5rem; color: #1e293b; letter-spacing: -0.02em; }

        .maintenance-v3-tabs { display: flex; gap: 1rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.5rem; }
        .v3-tab { display: flex; align-items: center; gap: 0.75rem; padding: 1rem 2rem; background: none; border: none; color: #94a3b8; font-weight: 700; cursor: pointer; transition: 0.3s; position: relative; }
        .v3-tab.active { color: #3b82f6; }
        .v3-tab.active::after { content: ''; position: absolute; bottom: -0.5rem; left: 0; width: 100%; height: 3px; background: #3b82f6; border-radius: 10px; }

        .filter-v3-bar { padding: 1.25rem 2.5rem; display: flex; gap: 1.5rem; align-items: center; background: #fff; }
        .search-v3-box-main { flex: 1; height: 50px; background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 0 1.25rem; display: flex; align-items: center; gap: 1rem; }
        .search-v3-box-main input { background: none; border: none; outline: none; width: 100%; color: #1e293b; font-weight: 600; font-size: 0.95rem; }
        .btn-filter-v3 { height: 50px; padding: 0 1.5rem; border-radius: 14px; background: #fff; border: 1.5px solid #e2e8f0; color: #475569; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; cursor: pointer; }

        .tickets-v3-list { display: flex; flex-direction: column; gap: 1rem; }
        .ticket-v3-card { padding: 2rem; display: flex; align-items: center; gap: 3rem; background: #fff; transition: 0.3s; }
        .ticket-v3-card:hover { transform: translateX(8px); border-color: #3b82f6; }

        .t-v3-left { width: 120px; display: flex; flex-direction: column; gap: 0.75rem; }
        .t-v3-id { font-family: monospace; font-weight: 800; color: #3b82f6; font-size: 0.9rem; }
        .t-v3-severity { padding: 0.3rem 0.75rem; border-radius: 8px; font-size: 0.7rem; font-weight: 900; text-transform: uppercase; text-align: center; }

        .t-v3-mid { flex: 1; display: flex; flex-direction: column; gap: 0.75rem; }
        .t-v3-asset { display: flex; align-items: center; gap: 1rem; }
        .t-v3-asset h4 { font-size: 1.1rem; font-weight: 800; color: #1e293b; }
        .t-v3-code { font-size: 0.8rem; font-weight: 700; color: #94a3b8; }
        .t-v3-issue { color: #475569; font-size: 0.95rem; line-height: 1.4; font-weight: 500; }
        .t-v3-meta { display: flex; align-items: center; gap: 1.5rem; color: #94a3b8; font-size: 0.8rem; font-weight: 700; }
        .t-v3-meta span { color: #64748b; }

        .t-v3-right { display: flex; flex-direction: column; align-items: flex-end; gap: 1.25rem; width: 180px; }
        .t-v3-status { display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 1.25rem; border-radius: 100px; font-size: 0.8rem; font-weight: 800; }
        .pulse-dot-v3 { width: 8px; height: 8px; background: #3b82f6; border-radius: 50%; animation: pulse-v3 1.5s infinite; }
        @keyframes pulse-v3 { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
        
        .btn-v3-details { color: #3b82f6; font-weight: 800; font-size: 0.9rem; background: none; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.25rem; }

        .btn-v3-primary { background: #3b82f6; color: #fff; padding: 0 1.75rem; height: 50px; border-radius: 14px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; border: none; cursor: pointer; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2); }
        .btn-v3-outline { border: 1px solid #e2e8f0; color: #1e293b; padding: 0 1.5rem; height: 50px; border-radius: 14px; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; background: #fff; cursor: pointer; }
      `}</style>
    </motion.div>
  );
}
