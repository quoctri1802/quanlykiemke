"use client";

import React, { useState, useEffect } from 'react';
import { 
  Monitor, 
  Cpu, 
  Search, 
  Plus, 
  Filter, 
  Shield, 
  RefreshCcw,
  Server,
  Smartphone,
  HardDrive,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  LayoutGrid,
  Zap,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentUser, User } from '@/utils/auth';
import { AddAssetModal, AssetDetailsModal } from '@/components/Modals';

import { getAssets } from '@/app/actions/assets';

export default function ITAssetsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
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
    const data = await getAssets('Hạ tầng CNTT');
    setAssets(data);
    setIsRefreshing(false);
  };

  const handleRefresh = () => {
    fetchData();
  };

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Online': return { color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' };
      case 'Warning': return { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' };
      case 'Offline': return { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' };
      default: return { color: '#64748b', bg: '#f1f5f9' };
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'Server': return <Server size={24} />;
      case 'Laptop': return <Smartphone size={24} />;
      case 'Network': return <Globe size={24} />;
      default: return <Monitor size={24} />;
    }
  };

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    asset.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      className="page-v3-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <header className="page-v3-header">
        <div className="header-v3-left">
          <div className="v3-breadcrumb">Hệ thống / Hạ tầng CNTT</div>
          <h1>Quản Lý Tài Sản Công Nghệ</h1>
        </div>
        <div className="header-v3-right">
          <button className={`btn-v3-refresh ${isRefreshing ? 'spinning' : ''}`} onClick={handleRefresh}>
            <RefreshCcw size={18} />
          </button>
          <button className="btn-v3-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={20} />
            <span>THÊM THIẾT BỊ</span>
          </button>
        </div>
      </header>

      <section className="it-stats-v3">
        <div className="it-stat-pill card">
          <Server size={24} color="#3b82f6" />
          <div className="it-stat-info">
            <span>Máy chủ Hệ thống</span>
            <p>12 / 12 Trực tuyến</p>
          </div>
        </div>
        <div className="it-stat-pill card">
          <Shield size={24} color="#10b981" />
          <div className="it-stat-info">
            <span>Bảo mật hạ tầng</span>
            <p>Đã quét: 2 giờ trước</p>
          </div>
        </div>
      </section>

      <div className="assets-v3-grid">
        {filteredAssets.map((asset, i) => {
          const status = getStatusStyle(asset.status);
          return (
            <motion.div 
              key={asset.id}
              className="it-v3-card card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => { setSelectedAsset(asset); setIsDetailsOpen(true); }}
            >
              <div className="it-v3-top">
                <div className="it-v3-type-icon">{getTypeIcon(asset.type)}</div>
                <div className={`it-v3-status-dot ${asset.status.toLowerCase()}`}></div>
              </div>

              <div className="it-v3-main">
                <span className="it-v3-code">{asset.code}</span>
                <h3 className="it-v3-name">{asset.name}</h3>
                <div className="it-v3-specs">
                  <Cpu size={14} />
                  <span>{asset.specs}</span>
                </div>
                <div className="it-v3-ip">
                  <Zap size={14} />
                  <span>IP: {asset.ip}</span>
                </div>
              </div>

              <div className="it-v3-footer">
                <span className="it-v3-dept">{asset.dept}</span>
                <span className="it-v3-status-txt" style={{ color: status.color }}>{asset.status}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AddAssetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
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
        .btn-v3-refresh.spinning { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .btn-v3-primary { background: #3b82f6; color: #fff; padding: 0 1.75rem; height: 50px; border-radius: 14px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; border: none; cursor: pointer; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2); }

        .it-stats-v3 { display: flex; gap: 1.5rem; }
        .it-stat-pill { display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem 2rem; background: #fff; flex: 1; max-width: 350px; }
        .it-stat-info span { font-size: 0.85rem; color: #64748b; font-weight: 700; }
        .it-stat-info p { font-size: 1.25rem; font-weight: 800; color: #1e293b; }

        .assets-v3-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
        .it-v3-card { padding: 2rem; background: #fff; cursor: pointer; transition: 0.3s; }
        .it-v3-card:hover { transform: translateY(-8px); border-color: #3b82f6; }

        .it-v3-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .it-v3-type-icon { color: #3b82f6; }
        .it-v3-status-dot { width: 12px; height: 12px; border-radius: 50%; }
        .it-v3-status-dot.online { background: #10b981; box-shadow: 0 0 10px rgba(16, 185, 129, 0.4); }
        .it-v3-status-dot.warning { background: #f59e0b; box-shadow: 0 0 10px rgba(245, 158, 11, 0.4); }
        .it-v3-status-dot.offline { background: #ef4444; box-shadow: 0 0 10px rgba(239, 68, 68, 0.4); }

        .it-v3-code { font-size: 0.75rem; font-weight: 800; color: #3b82f6; font-family: monospace; letter-spacing: 0.05em; }
        .it-v3-name { font-size: 1.2rem; font-weight: 800; color: #1e293b; margin: 0.5rem 0 1.5rem; line-height: 1.3; }
        
        .it-v3-specs, .it-v3-ip { display: flex; align-items: center; gap: 0.75rem; color: #64748b; font-size: 0.85rem; margin-bottom: 0.5rem; font-weight: 600; }
        
        .it-v3-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1.5rem; border-top: 1px solid #f1f5f9; margin-top: 1rem; }
        .it-v3-dept { font-size: 0.8rem; font-weight: 700; color: #94a3b8; }
        .it-v3-status-txt { font-size: 0.8rem; font-weight: 800; text-transform: uppercase; }
      `}</style>
    </motion.div>
  );
}
