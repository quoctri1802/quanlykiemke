"use client";

import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  AlertTriangle,
  History,
  MoreVertical,
  Plus,
  Clock,
  Layers,
  Zap,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentUser, User } from '@/utils/auth';
import { StockModal } from '@/components/Modals';

const mockConsumables = [
  { id: 1, code: 'CON-GS-001', name: 'Găng tay phẫu thuật (Size 7)', stock: 450, unit: 'Đôi', minStock: 500, expiry: '2026-12-30', status: 'Sắp hết' },
  { id: 2, code: 'CON-MS-023', name: 'Khẩu trang N95', stock: 1200, unit: 'Cái', minStock: 200, expiry: '2027-05-15', status: 'Bình thường' },
  { id: 3, code: 'CON-SY-045', name: 'Bơm kim tiêm 5ml', stock: 3200, unit: 'Cái', minStock: 500, expiry: '2026-06-10', status: 'Cận hạn' },
  { id: 4, code: 'CON-GT-089', name: 'Bông tẩm cồn', stock: 80, unit: 'Hộp', minStock: 100, expiry: '2028-01-20', status: 'Sắp hết' },
  { id: 5, code: 'CON-IV-012', name: 'Bộ dây truyền dịch', stock: 15, unit: 'Cái', minStock: 50, expiry: '2026-08-14', status: 'Nghiêm trọng' },
];

export default function ConsumablesPage() {
  const [user, setUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalConfig, setModalConfig] = useState<{ isOpen: boolean, type: 'in' | 'out' }>({ isOpen: false, type: 'in' });

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Bình thường': return '#10b981';
      case 'Sắp hết': return '#f59e0b';
      case 'Cận hạn': return '#f97316';
      case 'Nghiêm trọng': return '#ef4444';
      default: return '#64748b';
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
          <div className="v3-breadcrumb">Kho / Vật tư & Hóa chất</div>
          <h1>Quản Lý Vật Tư Tiêu Hao</h1>
        </div>
        <div className="header-v3-right">
          <button className="btn-v3-outline" onClick={() => setModalConfig({ isOpen: true, type: 'out' })}>
            <ArrowUpFromLine size={18} />
            <span>XUẤT KHO</span>
          </button>
          <button className="btn-v3-primary" onClick={() => setModalConfig({ isOpen: true, type: 'in' })}>
            <Plus size={20} />
            <span>NHẬP KHO MỚI</span>
          </button>
        </div>
      </header>

      <section className="consumables-v3-stats">
        <div className="c-v3-stat card alert">
          <div className="c-v3-stat-content">
            <span className="c-v3-stat-label">Sắp hết hàng</span>
            <h3>05</h3>
            <p>Mặt hàng dưới mức tối thiểu</p>
          </div>
          <div className="c-v3-stat-icon danger"><TrendingDown size={28} /></div>
        </div>
        <div className="c-v3-stat card warning">
          <div className="c-v3-stat-content">
            <span className="c-v3-stat-label">Cận hạn sử dụng</span>
            <h3>18</h3>
            <p>Sẽ hết hạn trong 30 ngày tới</p>
          </div>
          <div className="c-v3-stat-icon warning"><Clock size={28} /></div>
        </div>
        <div className="c-v3-stat card primary">
          <div className="c-v3-stat-content">
            <span className="c-v3-stat-label">Tổng mặt hàng</span>
            <h3>142</h3>
            <p>Đang được quản lý tại kho</p>
          </div>
          <div className="c-v3-stat-icon primary"><Layers size={28} /></div>
        </div>
      </section>

      <div className="consumables-v3-main card">
        <div className="section-header-v3">
          <div className="title-box">
            <Search size={22} color="#3b82f6" />
            <h3>Danh mục vật tư trong kho</h3>
          </div>
          <div className="search-v3-box mini">
            <Search size={18} color="#64748b" />
            <input 
              type="text" 
              placeholder="Tìm theo tên hoặc mã..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="c-v3-table-wrapper">
          <table className="c-v3-table">
            <thead>
              <tr>
                <th>Mã Vật Tư</th>
                <th>Tên Vật Tư</th>
                <th>Số Lượng</th>
                <th>Đơn Vị</th>
                <th>Hạn Sử Dụng</th>
                <th>Trạng Thái</th>
                <th style={{ textAlign: 'right' }}>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {mockConsumables.map((item, i) => (
                <tr key={item.id}>
                  <td className="c-v3-code">{item.code}</td>
                  <td className="c-v3-name">{item.name}</td>
                  <td className="c-v3-stock">
                    <span style={{ color: item.stock < item.minStock ? '#ef4444' : 'inherit' }}>
                      {item.stock}
                    </span>
                  </td>
                  <td>{item.unit}</td>
                  <td className="c-v3-expiry">{item.expiry}</td>
                  <td>
                    <div className="c-v3-status" style={{ color: getStatusColor(item.status), background: `${getStatusColor(item.status)}15` }}>
                      <div className="dot" style={{ background: getStatusColor(item.status) }}></div>
                      <span>{item.status}</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-c-v3-more"><MoreVertical size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <StockModal 
        isOpen={modalConfig.isOpen} 
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })} 
        type={modalConfig.type} 
      />

      <style jsx>{`
        .page-v3-container { display: flex; flex-direction: column; gap: 2.5rem; }
        .page-v3-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v3-breadcrumb { font-size: 0.75rem; text-transform: uppercase; color: #3b82f6; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .page-v3-header h1 { font-size: 2.5rem; color: #1e293b; letter-spacing: -0.02em; }

        .btn-v3-outline { background: #fff; border: 1px solid #e2e8f0; color: #1e293b; padding: 0 1.5rem; height: 50px; border-radius: 14px; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; cursor: pointer; transition: 0.3s; }
        .btn-v3-primary { background: #3b82f6; color: #fff; padding: 0 1.75rem; height: 50px; border-radius: 14px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; border: none; cursor: pointer; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2); }

        .consumables-v3-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .c-v3-stat { padding: 2rem; display: flex; justify-content: space-between; align-items: center; background: #fff; }
        .c-v3-stat-label { font-size: 0.85rem; color: #64748b; font-weight: 700; text-transform: uppercase; margin-bottom: 0.5rem; display: block; }
        .c-v3-stat h3 { font-size: 2.5rem; font-weight: 800; color: #1e293b; }
        .c-v3-stat p { font-size: 0.85rem; color: #94a3b8; font-weight: 600; }
        .c-v3-stat-icon { width: 64px; height: 64px; border-radius: 18px; display: flex; align-items: center; justify-content: center; }
        .c-v3-stat-icon.danger { background: #fee2e2; color: #ef4444; }
        .c-v3-stat-icon.warning { background: #fffbeb; color: #f59e0b; }
        .c-v3-stat-icon.primary { background: #eff6ff; color: #3b82f6; }

        .consumables-v3-main { padding: 0; overflow: hidden; background: #fff; }
        .section-header-v3 { display: flex; justify-content: space-between; align-items: center; padding: 2.5rem; }
        .title-box { display: flex; align-items: center; gap: 1rem; }
        .title-box h3 { font-size: 1.35rem; color: #1e293b; }
        .search-v3-box { height: 48px; padding: 0 1.25rem; border-radius: 12px; width: 280px; background: #f8fafc; border: 1px solid #e2e8f0; display: flex; align-items: center; gap: 0.75rem; }
        .search-v3-box input { background: none; border: none; color: #1e293b; outline: none; width: 100%; font-size: 0.9rem; }

        .c-v3-table { width: 100%; border-collapse: collapse; }
        .c-v3-table th { background: #f8fafc; padding: 1.5rem 2.5rem; text-align: left; font-size: 0.75rem; color: #64748b; text-transform: uppercase; font-weight: 800; border-bottom: 1px solid #f1f5f9; }
        .c-v3-table td { padding: 1.75rem 2.5rem; border-bottom: 1px solid #f1f5f9; font-size: 0.95rem; }
        .c-v3-code { font-family: monospace; color: #3b82f6; font-weight: 800; }
        .c-v3-name { font-weight: 700; color: #1e293b; }
        .c-v3-stock { font-weight: 800; }
        .c-v3-expiry { color: #64748b; font-weight: 600; }
        
        .c-v3-status { display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.4rem 1rem; border-radius: 100px; font-size: 0.75rem; font-weight: 800; }
        .c-v3-status .dot { width: 6px; height: 6px; border-radius: 50%; }
        .btn-c-v3-more { background: none; border: none; color: #94a3b8; cursor: pointer; }
      `}</style>
    </motion.div>
  );
}
