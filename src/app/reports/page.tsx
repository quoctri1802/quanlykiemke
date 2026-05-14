"use client";

import React, { useState } from 'react';
import { 
  FileBarChart, 
  Download, 
  Filter, 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  PieChart as PieIcon, 
  BarChart3, 
  ArrowUpRight,
  FileText,
  Printer,
  ChevronRight,
  Zap,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Package,
  ClipboardCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

const reportTypes = [
  { id: 'inventory', name: 'Báo cáo Kiểm kê Tài sản', icon: FileText, desc: 'Tổng hợp danh mục, giá trị và tình trạng thiết bị hiện có.' },
  { id: 'maintenance', name: 'Báo cáo Bảo trì & Sửa chữa', icon: Wrench, desc: 'Lịch sử bảo trì, chi phí sửa chữa và hiệu suất vận hành.' },
  { id: 'consumables', name: 'Báo cáo Vật tư Tiêu hao', icon: Package, desc: 'Biến động xuất nhập kho và dự báo nhu cầu tương lai.' },
  { id: 'audit', name: 'Báo cáo Đối soát & Chênh lệch', icon: ClipboardCheck, desc: 'Kết quả đối chiếu thực tế và dữ liệu hệ thống.' },
];

export default function ReportsPage() {
  const [selectedType, setSelectedType] = useState('inventory');

  return (
    <motion.div 
      className="page-v3-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <header className="page-v3-header">
        <div className="header-v3-left">
          <div className="v3-breadcrumb">Hệ thống / Phân tích & Báo cáo</div>
          <h1>Trung Tâm Thống Kê & Báo Cáo</h1>
        </div>
        <div className="header-v3-right">
          <button className="btn-v3-outline">
            <Printer size={18} />
            <span>IN NHANH</span>
          </button>
          <button className="btn-v3-primary">
            <Download size={18} />
            <span>XUẤT BÁO CÁO (PDF/EXCEL)</span>
          </button>
        </div>
      </header>

      <section className="reports-v3-grid">
        <div className="reports-sidebar card">
          <div className="reports-nav-header">
            <h3>Loại Báo Cáo</h3>
          </div>
          <div className="reports-nav-list">
            {reportTypes.map((type) => (
              <button 
                key={type.id}
                className={`report-nav-item ${selectedType === type.id ? 'active' : ''}`}
                onClick={() => setSelectedType(type.id)}
              >
                <div className="report-nav-icon"><type.icon size={20} /></div>
                <div className="report-nav-info">
                  <span className="type-name">{type.name}</span>
                  <p className="type-desc">{type.desc}</p>
                </div>
                <ChevronRight size={16} className="arrow" />
              </button>
            ))}
          </div>
        </div>

        <div className="reports-main-content">
          <div className="reports-dashboard-grid">
            <div className="reports-chart-card card">
              <div className="card-header">
                <div className="title">
                  <BarChart3 size={20} color="#3b82f6" />
                  <h4>Phân bổ tình trạng tài sản</h4>
                </div>
                <div className="period">30 ngày qua</div>
              </div>
              <div className="sim-chart-v3">
                <div className="chart-bar-v3-group">
                  {[85, 12, 3].map((val, i) => (
                    <div key={i} className="chart-bar-v3-container">
                      <motion.div 
                        className="chart-bar-v3" 
                        initial={{ height: 0 }}
                        animate={{ height: `${val}%` }}
                        style={{ background: i === 0 ? '#10b981' : i === 1 ? '#f59e0b' : '#ef4444' }}
                      />
                      <span className="bar-label">{i === 0 ? 'Tốt' : i === 1 ? 'Cần sửa' : 'Hỏng'}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="chart-legend-v3">
                <div className="leg-item"><div className="dot good"></div> <span>Hoạt động: 85%</span></div>
                <div className="leg-item"><div className="dot warning"></div> <span>Đang bảo trì: 12%</span></div>
                <div className="leg-item"><div className="dot danger"></div> <span>Ngưng sử dụng: 3%</span></div>
              </div>
            </div>

            <div className="reports-summary-cards">
              <div className="summary-pill card">
                <div className="pill-icon good"><TrendingUp size={24} /></div>
                <div className="pill-data">
                  <span>Giá trị tài sản tăng</span>
                  <h4>+12.5%</h4>
                  <p>So với quý trước</p>
                </div>
              </div>
              <div className="summary-pill card">
                <div className="pill-icon danger"><TrendingDown size={24} /></div>
                <div className="pill-data">
                  <span>Tỷ lệ hỏng hóc</span>
                  <h4>-2.1%</h4>
                  <p>Cải thiện đáng kể</p>
                </div>
              </div>
            </div>
          </div>

          <div className="reports-table-preview card">
            <div className="card-header">
              <div className="title">
                <FileBarChart size={20} color="#3b82f6" />
                <h4>Bản xem trước dữ liệu báo cáo</h4>
              </div>
              <div className="actions">
                <button className="btn-filter-mini"><Filter size={16} /> Lọc dữ liệu</button>
              </div>
            </div>
            <div className="table-wrapper-v3">
              <table className="v3-preview-table">
                <thead>
                  <tr>
                    <th>Khoa Phòng</th>
                    <th>Tổng Tài Sản</th>
                    <th>Đã Kiểm Kê</th>
                    <th>Chênh Lệch</th>
                    <th>Giá Trị Ước Tính</th>
                    <th>Tình Trạng</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="bold">Khoa ICU</td>
                    <td>450</td>
                    <td>442</td>
                    <td className="danger">-8</td>
                    <td>4.2 tỷ VNĐ</td>
                    <td><span className="status-tag good">Ổn định</span></td>
                  </tr>
                  <tr>
                    <td className="bold">Phòng Mổ</td>
                    <td>210</td>
                    <td>210</td>
                    <td className="success">0</td>
                    <td>8.5 tỷ VNĐ</td>
                    <td><span className="status-tag good">Ổn định</span></td>
                  </tr>
                  <tr>
                    <td className="bold">Khoa Nhi</td>
                    <td>125</td>
                    <td>118</td>
                    <td className="danger">-7</td>
                    <td>1.8 tỷ VNĐ</td>
                    <td><span className="status-tag warning">Cần kiểm tra</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .page-v3-container { display: flex; flex-direction: column; gap: 2.5rem; }
        .page-v3-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v3-breadcrumb { font-size: 0.75rem; text-transform: uppercase; color: #3b82f6; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .page-v3-header h1 { font-size: 2.5rem; color: #1e293b; letter-spacing: -0.02em; }

        .btn-v3-outline { background: #fff; border: 1px solid #e2e8f0; color: #1e293b; padding: 0 1.5rem; height: 50px; border-radius: 14px; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; cursor: pointer; transition: 0.3s; }
        .btn-v3-primary { background: #3b82f6; color: #fff; padding: 0 1.75rem; height: 50px; border-radius: 14px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; border: none; cursor: pointer; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2); }

        .reports-v3-grid { display: grid; grid-template-columns: 350px 1fr; gap: 1.5rem; align-items: start; }
        
        .reports-sidebar { padding: 1.5rem; background: #fff; position: sticky; top: 20px; }
        .reports-nav-header h3 { font-size: 0.85rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 1.5rem; padding-left: 1rem; }
        .reports-nav-list { display: flex; flex-direction: column; gap: 0.5rem; }
        .report-nav-item { 
          display: flex; align-items: center; gap: 1.25rem; padding: 1.25rem; border-radius: 16px;
          background: transparent; border: 1px solid transparent; text-align: left; transition: 0.3s; cursor: pointer;
        }
        .report-nav-item:hover { background: #f8fafc; }
        .report-nav-item.active { background: #eff6ff; border-color: #3b82f6; }
        .report-nav-icon { width: 44px; height: 44px; border-radius: 12px; background: #fff; display: flex; align-items: center; justify-content: center; color: #64748b; box-shadow: 0 4px 10px rgba(0,0,0,0.05); }
        .report-nav-item.active .report-nav-icon { background: #3b82f6; color: #fff; }
        .report-nav-info { flex: 1; }
        .type-name { font-weight: 800; color: #1e293b; font-size: 0.95rem; display: block; margin-bottom: 2px; }
        .type-desc { font-size: 0.75rem; color: #94a3b8; font-weight: 600; line-height: 1.4; }
        .report-nav-item .arrow { color: #cbd5e1; opacity: 0; transition: 0.3s; }
        .report-nav-item.active .arrow { opacity: 1; color: #3b82f6; }

        .reports-main-content { display: flex; flex-direction: column; gap: 1.5rem; }
        .reports-dashboard-grid { display: grid; grid-template-columns: 1fr 320px; gap: 1.5rem; }
        
        .reports-chart-card { padding: 2rem; background: #fff; }
        .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .card-header .title { display: flex; align-items: center; gap: 0.75rem; }
        .card-header h4 { font-size: 1.1rem; color: #1e293b; font-weight: 800; }
        .card-header .period { font-size: 0.8rem; font-weight: 700; color: #94a3b8; }

        .sim-chart-v3 { height: 200px; display: flex; align-items: flex-end; justify-content: center; margin-bottom: 2rem; border-bottom: 1px solid #f1f5f9; padding-bottom: 1rem; }
        .chart-bar-v3-group { display: flex; align-items: flex-end; gap: 4rem; height: 100%; }
        .chart-bar-v3-container { display: flex; flex-direction: column; align-items: center; gap: 1rem; width: 60px; height: 100%; justify-content: flex-end; }
        .chart-bar-v3 { width: 40px; border-radius: 8px 8px 2px 2px; }
        .bar-label { font-size: 0.75rem; font-weight: 800; color: #64748b; }

        .chart-legend-v3 { display: flex; justify-content: center; gap: 2rem; }
        .leg-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; font-weight: 700; color: #64748b; }
        .dot { width: 10px; height: 10px; border-radius: 50%; }
        .dot.good { background: #10b981; }
        .dot.warning { background: #f59e0b; }
        .dot.danger { background: #ef4444; }

        .reports-summary-cards { display: flex; flex-direction: column; gap: 1.5rem; }
        .summary-pill { padding: 1.5rem; display: flex; gap: 1.25rem; align-items: center; background: #fff; }
        .pill-icon { width: 56px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center; }
        .pill-icon.good { background: #ecfdf5; color: #10b981; }
        .pill-icon.danger { background: #fef2f2; color: #ef4444; }
        .pill-data span { font-size: 0.8rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; }
        .pill-data h4 { font-size: 1.5rem; font-weight: 900; color: #1e293b; }
        .pill-data p { font-size: 0.75rem; color: #64748b; font-weight: 600; }

        .reports-table-preview { padding: 0; background: #fff; overflow: hidden; }
        .reports-table-preview .card-header { padding: 1.5rem 2rem; border-bottom: 1px solid #f1f5f9; margin-bottom: 0; }
        .btn-filter-mini { background: #f8fafc; border: 1px solid #e2e8f0; padding: 0.5rem 1rem; border-radius: 10px; font-size: 0.8rem; font-weight: 700; color: #64748b; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }

        .v3-preview-table { width: 100%; border-collapse: collapse; text-align: left; }
        .v3-preview-table th { background: #f8fafc; padding: 1.25rem 2rem; font-size: 0.7rem; color: #94a3b8; text-transform: uppercase; font-weight: 800; }
        .v3-preview-table td { padding: 1.25rem 2rem; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
        .v3-preview-table td.bold { font-weight: 800; color: #1e293b; }
        .v3-preview-table td.danger { color: #ef4444; font-weight: 800; }
        .v3-preview-table td.success { color: #10b981; font-weight: 800; }

        .status-tag { padding: 0.3rem 0.75rem; border-radius: 100px; font-size: 0.75rem; font-weight: 800; }
        .status-tag.good { background: #ecfdf5; color: #10b981; }
        .status-tag.warning { background: #fffbeb; color: #f59e0b; }
      `}</style>
    </motion.div>
  );
}
