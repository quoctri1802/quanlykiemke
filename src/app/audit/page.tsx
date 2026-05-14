"use client";

import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Play, 
  History, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Search,
  Zap,
  TrendingUp,
  BarChart3,
  Calendar,
  MoreVertical,
  ArrowRight,
  Scan as Scanner,
  Filter,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuditSessionModal } from '@/components/Modals';

const auditStats = [
  { label: 'Hoàn thành', value: '85%', color: '#10b981' },
  { label: 'Chênh lệch', value: '12', color: '#ef4444' },
  { label: 'Đang kiểm', value: '01', color: '#f59e0b' },
];

const auditHistory = [
  { id: 'AUD-2026-05', name: 'Kiểm kê Khoa ICU định kỳ T5', date: '12/05/2026', total: 450, matches: 442, diff: 8, status: 'Đang chạy', note: 'Phát hiện 8 máy bơm tiêm mượn từ khoa Nhi.' },
  { id: 'AUD-2026-04', name: 'Kiểm kê Tổng hợp Quý I', date: '15/04/2026', total: 2100, matches: 2095, diff: 5, status: 'Hoàn thành', note: 'Hệ thống dữ liệu khớp 99.7%. 5 thiết bị thanh lý chưa cập nhật.' },
  { id: 'AUD-2026-03', name: 'Kiểm kê vật tư tiêu hao đột xuất', date: '20/03/2026', total: 120, matches: 120, diff: 0, status: 'Hoàn thành', note: 'Không có chênh lệch.' },
];

export default function AuditPage() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <motion.div 
      className="page-v3-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <header className="page-v3-header">
        <div className="header-v3-left">
          <div className="v3-breadcrumb">Hệ thống / Kiểm kê & Đối soát</div>
          <h1>Trung Tâm Kiểm Kê Tài Sản</h1>
        </div>
        <div className="header-v3-right">
          <button className="btn-v3-outline">
            <Download size={18} />
            <span>XUẤT BÁO CÁO</span>
          </button>
          <button className="btn-v3-primary" onClick={() => setIsAuditModalOpen(true)}>
            <Play size={18} />
            <span>KÍCH HOẠT PHIÊN MỚI</span>
          </button>
        </div>
      </header>

      <section className="audit-v3-stats">
        <div className="audit-v3-main-pill card">
          <div className="audit-pill-content">
            <div className="pill-header">
              <TrendingUp size={20} color="#3b82f6" />
              <span>Chỉ số chính xác trung bình</span>
            </div>
            <h2>99.4%</h2>
            <div className="audit-v3-progress">
              <div className="audit-v3-bar" style={{ width: '99.4%' }}></div>
            </div>
          </div>
          <div className="audit-pill-icon">
            <BarChart3 size={48} color="#3b82f6" />
          </div>
        </div>
        
        <div className="audit-v3-side-stats">
          {auditStats.map((stat, i) => (
            <motion.div 
              key={stat.label} 
              className="audit-side-card card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="side-label">{stat.label}</span>
              <h3 style={{ color: stat.color }}>{stat.value}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="audit-v3-main card">
        <div className="section-header-v3">
          <div className="title-box">
            <Zap size={22} color="#3b82f6" />
            <h3>Nhật ký các đợt kiểm kê chuyên sâu</h3>
          </div>
          <div className="filter-group-v3">
            <div className="search-v3-box-mini">
              <Search size={16} />
              <input type="text" placeholder="Tìm theo mã hoặc tên đợt..." />
            </div>
            <button className="btn-filter-v3-mini"><Filter size={16} /></button>
          </div>
        </div>

        <div className="table-container-v3">
          <table className="audit-v3-table">
            <thead>
              <tr>
                <th>Mã Đợt</th>
                <th>Tên Đợt Kiểm Kê</th>
                <th>Ngày Thực Hiện</th>
                <th>Tổng TB</th>
                <th>Khớp</th>
                <th>Lệch</th>
                <th>Trạng Thái</th>
                <th>Hội Đồng Nhận Xét</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {auditHistory.map((item, i) => (
                <motion.tr 
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <td className="code-v3">{item.id}</td>
                  <td className="name-v3">{item.name}</td>
                  <td className="date-v3">{item.date}</td>
                  <td>{item.total}</td>
                  <td className="success-v3">{item.matches}</td>
                  <td className={item.diff > 0 ? 'danger-v3' : ''}>{item.diff}</td>
                  <td>
                    <span className={`status-v3 ${item.status === 'Hoàn thành' ? 'done' : 'running'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="note-v3">{item.note}</td>
                  <td><button className="btn-more-v3"><MoreVertical size={16} /></button></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AuditSessionModal isOpen={isAuditModalOpen} onClose={() => setIsAuditModalOpen(false)} />

      <style jsx>{`
        .page-v3-container { display: flex; flex-direction: column; gap: 2.5rem; }
        .page-v3-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v3-breadcrumb { font-size: 0.75rem; text-transform: uppercase; color: #3b82f6; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .page-v3-header h1 { font-size: 2.5rem; color: #1e293b; letter-spacing: -0.02em; }

        .audit-v3-stats { display: grid; grid-template-columns: 1fr 300px; gap: 1.5rem; }
        .audit-v3-main-pill { padding: 2.5rem; display: flex; justify-content: space-between; align-items: center; background: #fff; }
        .pill-header { display: flex; align-items: center; gap: 0.75rem; color: #94a3b8; font-size: 0.85rem; font-weight: 700; text-transform: uppercase; margin-bottom: 1rem; }
        .audit-v3-main-pill h2 { font-size: 3.5rem; font-weight: 900; color: #1e293b; margin-bottom: 1.5rem; letter-spacing: -0.05em; }
        .audit-v3-progress { height: 8px; background: #f1f5f9; border-radius: 100px; overflow: hidden; width: 250px; }
        .audit-v3-bar { height: 100%; background: #3b82f6; box-shadow: 0 0 15px rgba(59, 130, 246, 0.4); }

        .audit-v3-side-stats { display: flex; flex-direction: column; gap: 1rem; }
        .audit-side-card { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; background: #fff; }
        .side-label { font-size: 0.75rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; }
        .audit-side-card h3 { font-size: 1.5rem; font-weight: 900; }

        .audit-v3-main { background: #fff; padding: 0; overflow: hidden; }
        .section-header-v3 { padding: 2rem; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; }
        .title-box { display: flex; align-items: center; gap: 1rem; }
        .title-box h3 { font-size: 1.25rem; font-weight: 800; color: #1e293b; }
        .filter-group-v3 { display: flex; gap: 1rem; }
        .search-v3-box-mini { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 0 1rem; display: flex; align-items: center; gap: 0.75rem; height: 44px; width: 260px; }
        .search-v3-box-mini input { background: none; border: none; outline: none; font-size: 0.9rem; font-weight: 600; width: 100%; }
        .btn-filter-v3-mini { width: 44px; height: 44px; border-radius: 10px; border: 1px solid #e2e8f0; background: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #64748b; }

        .table-container-v3 { overflow-x: auto; }
        .audit-v3-table { width: 100%; border-collapse: collapse; text-align: left; min-width: 1000px; }
        .audit-v3-table th { padding: 1.25rem 2rem; background: #f8fafc; font-size: 0.75rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; border-bottom: 1px solid #f1f5f9; }
        .audit-v3-table td { padding: 1.5rem 2rem; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; color: #475569; font-weight: 600; }
        .code-v3 { font-family: monospace; color: #3b82f6; font-weight: 800; }
        .name-v3 { color: #1e293b; font-weight: 700; }
        .success-v3 { color: #10b981; font-weight: 800; }
        .danger-v3 { color: #ef4444; font-weight: 800; }
        .status-v3 { padding: 0.35rem 0.75rem; border-radius: 100px; font-size: 0.75rem; font-weight: 800; }
        .status-v3.done { background: #ecfdf5; color: #10b981; }
        .status-v3.running { background: #eff6ff; color: #3b82f6; }
        .note-v3 { font-size: 0.8rem; color: #64748b; font-style: italic; max-width: 250px; }
        .btn-more-v3 { background: none; border: none; color: #cbd5e1; cursor: pointer; }

        .btn-v3-primary { background: #3b82f6; color: #fff; padding: 0 1.5rem; height: 48px; border-radius: 12px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; border: none; cursor: pointer; box-shadow: 0 8px 15px rgba(59, 130, 246, 0.2); }
        .btn-v3-outline { border: 1px solid #e2e8f0; color: #1e293b; padding: 0 1.25rem; height: 48px; border-radius: 12px; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; background: #fff; cursor: pointer; }
      `}</style>
    </motion.div>
  );
}
