"use client";

import React, { useState } from 'react';
import { 
  ArrowRightLeft, 
  MapPin, 
  User, 
  Clock, 
  FileText, 
  Search,
  Plus,
  Box,
  Repeat,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TransferModal } from '@/components/Modals';

const transferHistory = [
  { id: 'TRF-001', asset: 'Máy thở Dräger Savina 300', code: 'ME-ICU-0001', from: 'Kho trung tâm', to: 'Khoa ICU', person: 'Lê Văn An', date: '12/05/2026 10:15', status: 'Hoàn thành' },
  { id: 'TRF-002', asset: 'HP LaserJet Pro', code: 'IT-ADM-0021', from: 'Phòng IT', to: 'Phòng Hành chính', person: 'Trần Thị Kim', date: '11/05/2026 15:40', status: 'Hoàn thành' },
  { id: 'TRF-003', asset: 'Monitor theo dõi M-45', code: 'ME-OR-0123', from: 'Phòng Hồi sức', to: 'Xưởng Bảo trì', person: 'Nguyễn Hoàng', date: '11/05/2026 09:20', status: 'Đang vận chuyển' },
  { id: 'TRF-004', asset: 'Máy giúp thở V-10', code: 'ME-ICU-0089', from: 'Khoa ICU', to: 'Phòng Tiệt trùng', person: 'Phan Minh', date: '10/05/2026 14:00', status: 'Hoàn thành' },
];

export default function TransfersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.div 
      className="page-v3-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <header className="page-v3-header">
        <div className="header-v3-left">
          <div className="v3-breadcrumb">Hệ thống / Logistics & Vận chuyển</div>
          <h1>Bàn Giao & Điều Chuyển</h1>
        </div>
        <div className="header-v3-right">
          <button className="btn-v3-outline">
            <ShieldCheck size={18} />
            <span>XÁC NHẬN NHẬN</span>
          </button>
          <button className="btn-v3-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={20} />
            <span>TẠO LỆNH ĐIỀU CHUYỂN</span>
          </button>
        </div>
      </header>

      <div className="transfers-v3-grid">
        <section className="transfers-v3-left card">
          <div className="v3-section-header">
            <div className="v3-title-box">
              <Repeat size={22} color="#3b82f6" />
              <h3>Điều chuyển nhanh</h3>
            </div>
          </div>
          <p className="v3-section-desc">Khởi tạo quy trình bàn giao thiết bị tức thời giữa các bộ phận.</p>
          
          <div className="v3-transfer-form">
            <div className="v3-input-group">
              <label>Tìm tài sản hoặc Quét mã QR</label>
              <div className="v3-input-box card mini">
                <Search size={18} color="#64748b" />
                <input type="text" placeholder="Nhập mã ME-xxx hoặc quét..." />
              </div>
            </div>

            <div className="v3-route-visual">
              <div className="v3-route-node card">
                <MapPin size={20} color="#64748b" />
                <div className="v3-node-info">
                  <span>Nơi đi (Hiện tại)</span>
                  <p>Xác định tự động...</p>
                </div>
              </div>
              <div className="v3-route-connector">
                <div className="v3-connector-line"></div>
                <Zap size={14} className="v3-connector-icon" />
              </div>
              <div className="v3-route-node card active">
                <MapPin size={20} color="#3b82f6" />
                <div className="v3-node-info">
                  <span>Nơi đến (Đích)</span>
                  <select className="v3-node-select">
                    <option>Chọn khoa phòng nhận...</option>
                    <option>Khoa ICU</option>
                    <option>Phòng Mổ</option>
                    <option>Kho Dược</option>
                  </select>
                </div>
              </div>
            </div>

            <button className="btn-v3-full-primary" onClick={() => setIsModalOpen(true)}>
              XÁC NHẬN BÀN GIAO
            </button>
          </div>
        </section>

        <section className="transfers-v3-right card">
          <div className="v3-section-header">
            <div className="v3-title-box">
              <Clock size={22} color="#10b981" />
              <h3>Lịch sử vận chuyển</h3>
            </div>
            <button className="btn-v3-ghost">Tất cả</button>
          </div>

          <div className="v3-history-list">
            {transferHistory.map((trf, i) => (
              <motion.div 
                key={trf.id} 
                className="v3-history-item card"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="v3-trf-top">
                  <span className="v3-trf-id">{trf.id}</span>
                  <div className={`v3-trf-status ${trf.status === 'Hoàn thành' ? 'done' : 'moving'}`}>
                    {trf.status}
                  </div>
                </div>

                <div className="v3-trf-main">
                  <div className="v3-trf-asset">
                    <div className="v3-asset-icon-box"><Box size={18} /></div>
                    <div className="v3-asset-details">
                      <h4>{trf.asset}</h4>
                      <p>{trf.code}</p>
                    </div>
                  </div>
                  
                  <div className="v3-trf-route-mini">
                    <div className="v3-mini-node">
                      <span>Từ</span>
                      <p>{trf.from}</p>
                    </div>
                    <ArrowRightLeft size={16} color="#3b82f6" />
                    <div className="v3-mini-node">
                      <span>Đến</span>
                      <p>{trf.to}</p>
                    </div>
                  </div>
                </div>

                <div className="v3-trf-footer">
                  <div className="v3-trf-user">
                    <User size={14} />
                    <span>{trf.person} • {trf.date}</span>
                  </div>
                  <button className="btn-v3-doc"><FileText size={16} /> <span>Biên bản</span></button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <TransferModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <style jsx>{`
        .page-v3-container { display: flex; flex-direction: column; gap: 2.5rem; }
        .page-v3-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v3-breadcrumb { font-size: 0.75rem; text-transform: uppercase; color: #3b82f6; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .page-v3-header h1 { font-size: 2.5rem; color: #1e293b; letter-spacing: -0.02em; }

        .transfers-v3-grid { display: grid; grid-template-columns: 420px 1fr; gap: 2rem; align-items: start; }
        .v3-section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .v3-title-box { display: flex; align-items: center; gap: 1rem; }
        .v3-title-box h3 { font-size: 1.25rem; font-weight: 800; color: #1e293b; }
        .v3-section-desc { font-size: 0.9rem; color: #64748b; margin-bottom: 2.5rem; }
        
        .v3-input-group label { font-size: 0.8rem; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 0.75rem; display: block; }
        .v3-input-box { display: flex; align-items: center; gap: 1rem; padding: 0 1.25rem; height: 56px; border-radius: 16px; margin-bottom: 2.5rem; background: #f8fafc; border: 1px solid #e2e8f0; }
        .v3-input-box input { background: none; border: none; color: #1e293b; width: 100%; outline: none; font-size: 1rem; }

        .v3-route-visual { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 2.5rem; }
        .v3-route-node { display: flex; align-items: center; gap: 1.25rem; padding: 1.5rem; border-radius: 24px; background: #fff; }
        .v3-route-node.active { background: #eff6ff; border-color: #3b82f6; }
        .v3-node-info span { font-size: 0.7rem; color: #64748b; font-weight: 700; text-transform: uppercase; display: block; margin-bottom: 4px; }
        .v3-node-info p { font-weight: 700; color: #1e293b; font-size: 1.1rem; }
        .v3-node-select { background: none; border: none; color: #1e293b; font-weight: 700; font-size: 1.1rem; outline: none; width: 100%; }

        .v3-route-connector { display: flex; align-items: center; height: 40px; padding-left: 24px; }
        .v3-connector-line { width: 2px; height: 100%; background: #e2e8f0; }
        .v3-connector-icon { color: #3b82f6; margin-left: -8px; }

        .v3-history-list { display: flex; flex-direction: column; gap: 1rem; }
        .v3-history-item { padding: 1.75rem 2.5rem; background: #fff; transition: 0.3s; }
        .v3-history-item:hover { transform: translateX(10px); border-color: #3b82f6; }
        
        .v3-trf-top { display: flex; justify-content: space-between; margin-bottom: 1.5rem; }
        .v3-trf-id { font-family: monospace; font-weight: 800; color: #3b82f6; background: #eff6ff; padding: 0.3rem 0.75rem; border-radius: 8px; }
        .v3-trf-status { font-size: 0.75rem; font-weight: 800; text-transform: uppercase; padding: 0.4rem 1rem; border-radius: 100px; }
        .v3-trf-status.done { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .v3-trf-status.moving { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }

        .v3-trf-main { display: grid; grid-template-columns: 1fr 1.5fr; gap: 3rem; margin-bottom: 1.5rem; }
        .v3-trf-asset { display: flex; gap: 1.25rem; align-items: center; }
        .v3-asset-icon-box { width: 44px; height: 44px; border-radius: 12px; background: #f8fafc; display: flex; align-items: center; justify-content: center; color: #64748b; }
        .v3-asset-details h4 { font-size: 1.15rem; color: #1e293b; margin-bottom: 2px; }
        .v3-asset-details p { font-size: 0.85rem; color: #64748b; font-weight: 700; }
        
        .v3-trf-route-mini { display: flex; align-items: center; gap: 2rem; }
        .v3-mini-node span { font-size: 0.7rem; color: #64748b; text-transform: uppercase; font-weight: 700; }
        .v3-mini-node p { font-weight: 700; color: #1e293b; font-size: 1rem; }

        .v3-trf-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1.5rem; border-top: 1px solid #f1f5f9; }
        .v3-trf-user { display: flex; align-items: center; gap: 0.75rem; color: #64748b; font-size: 0.85rem; font-weight: 700; }
        .btn-v3-doc { display: flex; align-items: center; gap: 0.6rem; color: #3b82f6; font-weight: 800; font-size: 0.85rem; background: none; border: none; cursor: pointer; }

        .btn-v3-full-primary { width: 100%; height: 56px; border-radius: 18px; background: #3b82f6; color: #fff; font-weight: 800; font-size: 1rem; box-shadow: 0 10px 25px rgba(59, 130, 246, 0.2); cursor: pointer; border: none; transition: 0.3s; }
        .btn-v3-full-primary:hover { transform: translateY(-3px); box-shadow: 0 15px 35px rgba(59, 130, 246, 0.4); }
        .btn-v3-ghost { color: #3b82f6; font-weight: 800; font-size: 0.9rem; background: none; border: none; cursor: pointer; }
        .btn-v3-primary { background: #3b82f6; color: #fff; padding: 0 1.75rem; height: 50px; border-radius: 14px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; border: none; cursor: pointer; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2); }
        .btn-v3-outline { border: 1px solid #e2e8f0; color: #1e293b; padding: 0 1.5rem; height: 50px; border-radius: 14px; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; background: #fff; cursor: pointer; }

        @media (max-width: 1300px) { .transfers-v3-grid { grid-template-columns: 1fr; } .v3-trf-main { grid-template-columns: 1fr; gap: 1.5rem; } }
      `}</style>
    </motion.div>
  );
}
