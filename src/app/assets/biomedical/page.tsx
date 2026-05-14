"use client";

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreVertical, 
  QrCode, 
  History, 
  Wrench,
  CheckCircle2,
  AlertCircle,
  Clock,
  Box,
  RefreshCcw,
  Zap,
  Microscope,
  Activity,
  HeartPulse,
  Thermometer,
  Syringe,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentUser, User } from '@/utils/auth';
import { AddAssetModal, AssetDetailsModal } from '@/components/Modals';

import { getAssets } from '@/app/actions/assets';

export default function BiomedicalAssets() {
  const [user, setUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddAssetOpen, setIsAddAssetOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [assets, setAssets] = useState<any[]>([]);

  useEffect(() => {
    setUser(getCurrentUser());
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsRefreshing(true);
    const data = await getAssets('Duy trì sự sống');
    setAssets(data);
    setIsRefreshing(false);
  };

  const handleRefresh = () => {
    fetchData();
  };

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Hoạt động': return { bg: 'rgba(16, 185, 129, 0.1)', color: '#10b981', icon: CheckCircle2 };
      case 'Bảo trì': return { bg: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', icon: Clock };
      case 'Hỏng': return { bg: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', icon: AlertCircle };
      default: return { bg: '#f1f5f9', color: '#64748b', icon: Clock };
    }
  };

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    asset.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.dept.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      className="page-v3-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <header className="page-v3-header">
        <div className="header-v3-left">
          <div className="v3-breadcrumb">Hệ thống / Thiết bị chuyên dụng</div>
          <h1>Quản Lý Thiết Bị Y Tế</h1>
        </div>
        <div className="header-v3-right">
          <button className={`btn-v3-refresh ${isRefreshing ? 'spinning' : ''}`} onClick={handleRefresh}>
            <RefreshCcw size={18} />
          </button>
          <button className="btn-v3-outline">
            <Download size={18} />
            <span>XUẤT DỮ LIỆU</span>
          </button>
          {(user?.role === 'ADMIN' || user?.role === 'TECHNICIAN') && (
            <button className="btn-v3-primary" onClick={() => setIsAddAssetOpen(true)}>
              <Plus size={18} />
              <span>ĐĂNG KÝ MỚI</span>
            </button>
          )}
        </div>
      </header>

      <section className="filter-v3-bar card">
        <div className="search-v3-box card mini">
          <Search size={20} color="#64748b" />
          <input 
            type="text" 
            placeholder="Tìm theo tên, mã hoặc khoa phòng..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-v3-group">
          <button className="btn-v3-filter card"><Filter size={18} /> <span>Lọc</span></button>
          <div className="filter-v3-divider"></div>
          <button className="btn-v3-sort card"><span>Mới nhất</span></button>
        </div>
      </section>

      <div className="assets-v3-grid">
        {filteredAssets.map((asset, i) => {
          const status = getStatusStyle(asset.status);
          return (
            <motion.div 
              key={asset.id}
              className="asset-v3-card card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => { setSelectedAsset(asset); setIsDetailsOpen(true); }}
            >
              <div className="asset-v3-top">
                <div className="asset-v3-icon-box" style={{ background: `${asset.iconColor}15`, color: asset.iconColor }}>
                  <asset.icon size={24} />
                </div>
                <button className="btn-v3-more"><MoreVertical size={16} /></button>
              </div>

              <div className="asset-v3-main">
                <div className="asset-v3-code">{asset.code}</div>
                <h3 className="asset-v3-name">{asset.name}</h3>
                <div className="asset-v3-category">{asset.category}</div>
              </div>

              <div className="asset-v3-footer">
                <div className="asset-v3-dept">
                  <Box size={14} />
                  <span>{asset.dept}</span>
                </div>
                <div className="asset-v3-status-pill" style={{ background: status.bg, color: status.color }}>
                  <status.icon size={12} />
                  <span>{asset.status}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AddAssetModal isOpen={isAddAssetOpen} onClose={() => setIsAddAssetOpen(false)} />
      <AssetDetailsModal 
        isOpen={isDetailsOpen} 
        onClose={() => setIsDetailsOpen(false)} 
        asset={selectedAsset}
      />

      <style jsx>{`
        .page-v3-container { display: flex; flex-direction: column; gap: 2.5rem; }
        .page-v3-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v3-breadcrumb { font-size: 0.75rem; text-transform: uppercase; color: #3b82f6; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .page-v3-header h1 { font-size: 2.5rem; color: #1e293b; letter-spacing: -0.02em; }

        .btn-v3-refresh { width: 50px; height: 50px; border-radius: 14px; background: #fff; border: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: center; color: #64748b; cursor: pointer; transition: 0.3s; }
        .btn-v3-refresh:hover { color: #3b82f6; border-color: #3b82f6; }
        .btn-v3-refresh.spinning { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .btn-v3-outline { background: #fff; border: 1px solid #e2e8f0; color: #1e293b; padding: 0 1.5rem; height: 50px; border-radius: 14px; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; cursor: pointer; transition: 0.3s; }
        .btn-v3-outline:hover { border-color: #3b82f6; color: #3b82f6; }

        .btn-v3-primary { background: #3b82f6; color: #fff; padding: 0 1.75rem; height: 50px; border-radius: 14px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; border: none; cursor: pointer; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2); transition: 0.3s; }
        .btn-v3-primary:hover { transform: translateY(-2px); box-shadow: 0 15px 30px rgba(59, 130, 246, 0.3); }

        .filter-v3-bar { padding: 1rem 1.5rem; display: flex; gap: 1.5rem; align-items: center; background: #fff; }
        .search-v3-box { flex: 1; display: flex; align-items: center; gap: 1rem; padding: 0 1.25rem; height: 48px; border-radius: 12px; background: #f8fafc; border: 1px solid #e2e8f0; }
        .search-v3-box input { background: none; border: none; color: #1e293b; width: 100%; outline: none; font-size: 0.95rem; }

        .filter-v3-group { display: flex; align-items: center; gap: 1rem; }
        .btn-v3-filter, .btn-v3-sort { height: 48px; padding: 0 1.25rem; border-radius: 12px; background: #fff; border: 1px solid #e2e8f0; display: flex; align-items: center; gap: 0.75rem; color: #64748b; font-weight: 700; cursor: pointer; }
        .btn-v3-filter:hover, .btn-v3-sort:hover { color: #3b82f6; border-color: #3b82f6; }
        .filter-v3-divider { width: 1px; height: 24px; background: #e2e8f0; }

        .assets-v3-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
        .asset-v3-card { padding: 2rem; border-radius: 28px; background: #fff; cursor: pointer; transition: 0.3s; }
        .asset-v3-card:hover { transform: translateY(-8px); border-color: #3b82f6; box-shadow: 0 20px 40px rgba(0,0,0,0.05); }

        .asset-v3-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
        .asset-v3-icon-box { width: 56px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center; }
        .btn-v3-more { background: none; border: none; color: #94a3b8; cursor: pointer; }

        .asset-v3-code { font-size: 0.75rem; font-weight: 800; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.75rem; font-family: monospace; }
        .asset-v3-name { font-size: 1.2rem; font-weight: 800; color: #1e293b; margin-bottom: 0.5rem; line-height: 1.4; }
        .asset-v3-category { font-size: 0.85rem; color: #64748b; font-weight: 600; margin-bottom: 2rem; }

        .asset-v3-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1.5rem; border-top: 1px solid #f1f5f9; }
        .asset-v3-dept { display: flex; align-items: center; gap: 0.5rem; color: #64748b; font-size: 0.8rem; font-weight: 700; }
        .asset-v3-status-pill { display: flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0.8rem; border-radius: 100px; font-size: 0.75rem; font-weight: 800; }
      `}</style>
    </motion.div>
  );
}
