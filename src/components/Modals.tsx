"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  X, Save, Box, Tag, MapPin, User, Calendar, 
  ClipboardList, CheckCircle2, QrCode, Info, Activity, ShieldCheck as Shield, Zap,
  UserPlus, UserCog, Key, Package, ArrowRightLeft, Wrench, AlertTriangle, LayoutGrid,
  Scan as Scanner, PlayCircle, BarChart, History, ArrowRight, Printer, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="modal-overlay">
        <motion.div 
          className="modal-content"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
        >
          <div className="modal-header">
            <div className="title-group">
              <h3>{title}</h3>
            </div>
            <button onClick={onClose} className="close-btn"><X size={20} /></button>
          </div>
          <div className="modal-body">
            {children}
          </div>
        </motion.div>

        <style jsx>{`
          .modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(15, 23, 42, 0.4);
            backdrop-filter: blur(8px);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
          }
          .modal-content {
            width: 100%;
            max-width: 700px;
            max-height: 92vh;
            overflow-y: auto;
            background: #ffffff;
            border: 1px solid rgba(0,0,0,0.05);
            padding: 3rem;
            border-radius: 36px;
            box-shadow: 0 30px 60px -12px rgba(15, 23, 42, 0.12);
          }
          .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2.5rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid #f1f5f9;
          }
          .title-group h3 { font-size: 1.6rem; font-weight: 900; color: #0f172a; letter-spacing: -0.02em; }
          .close-btn { color: #94a3b8; transition: all 0.3s ease; background: none; border: none; cursor: pointer; }
          .close-btn:hover { color: #1e293b; transform: rotate(90deg); }
        `}</style>
      </div>
    )}
  </AnimatePresence>
);

/* Success Notification Component */
const SuccessMsg = ({ msg }: { msg: string }) => (
  <motion.div 
    className="success-overlay"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    <motion.div className="success-card glass" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
      <CheckCircle2 size={64} color="var(--secondary)" />
      <h2>Thành Công!</h2>
      <p>{msg}</p>
    </motion.div>
    <motion.div className="success-card glass" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
      <CheckCircle2 size={64} color="var(--secondary)" />
      <h2>Thành Công!</h2>
      <p>{msg}</p>
    </motion.div>
    <style jsx>{`
      .success-overlay { position: fixed; inset: 0; z-index: 3000; background: rgba(15, 23, 42, 0.4); display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px); }
      .success-card { padding: 4rem; text-align: center; border-radius: 40px; display: flex; flex-direction: column; align-items: center; gap: 1.5rem; background: #fff; box-shadow: 0 30px 60px rgba(0,0,0,0.1); }
      .success-card h2 { font-size: 2rem; color: #1e293b; }
      .success-card p { color: #64748b; font-size: 1.1rem; }
    `}</style>
  </motion.div>
);

import { addAsset } from '@/app/actions/assets';

export const AddAssetModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      code: formData.get('code'),
      dept: formData.get('dept'),
      category: 'Thiết bị Y tế', // Default for now
    };

    const res = await addAsset(data);
    setIsLoading(false);

    if (res.success) {
      setIsSuccess(true);
      setTimeout(() => { setIsSuccess(false); onClose(); window.location.reload(); }, 2000);
    } else {
      setError(res.error || 'Có lỗi xảy ra.');
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Đăng ký tài sản mới">
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group">
              <label>Tên tài sản / Thiết bị</label>
              <div className="input-wrapper glass">
                <Box size={18} />
                <input name="name" type="text" placeholder="VD: Máy thở Dräger Savina" required />
              </div>
            </div>
            <div className="input-group">
              <label>Số Serial (S/N)</label>
              <div className="input-wrapper glass">
                <Tag size={18} />
                <input name="code" type="text" placeholder="Nhập số serial..." required />
              </div>
            </div>
            <div className="input-group">
              <label>Khoa / Phòng sử dụng</label>
              <div className="input-wrapper glass">
                <MapPin size={18} />
                <select required>
                  <option value="">Chọn khoa phòng...</option>
                  <option>Khoa ICU</option>
                  <option>Phòng Mổ</option>
                  <option>Khoa Cấp cứu</option>
                  <option>Phòng Hành chính</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label>Người chịu trách nhiệm</label>
              <div className="input-wrapper glass">
                <User size={18} />
                <input type="text" placeholder="Tên nhân viên..." />
              </div>
            </div>
            <div className="input-group full">
              <label>Mô tả / Ghi chú</label>
              <div className="input-wrapper glass textarea">
                <ClipboardList size={18} />
                <textarea placeholder="Nhập thêm thông tin chi tiết (nếu có)..."></textarea>
              </div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Hủy bỏ</button>
            <button type="submit" className="btn-save-premium">
              <Save size={20} />
              <span>Lưu thông tin</span>
            </button>
          </div>
        </form>
      </Modal>
      {isSuccess && <SuccessMsg msg="Tài sản đã được đăng ký thành công vào hệ thống." />}
      <style jsx>{formStyles}</style>
    </>
  );
};

export const MaintenanceTicketModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => { setIsSuccess(false); onClose(); }, 2000);
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Tạo phiếu yêu cầu sửa chữa">
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group full">
              <label>Thiết bị gặp sự cố</label>
              <div className="input-wrapper glass">
                <Wrench size={18} />
                <select required>
                  <option value="">Chọn thiết bị từ danh sách...</option>
                  <option>ME-ICU-0001 - Máy thở Dräger</option>
                  <option>ME-RAD-0045 - Máy X-Ray Siemens</option>
                  <option>IT-ADM-0021 - Máy in HP</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label>Mức độ ưu tiên</label>
              <div className="input-wrapper glass">
                <AlertTriangle size={18} />
                <select required>
                  <option value="low">Thấp</option>
                  <option value="medium">Trung bình</option>
                  <option value="high">Cao (Khẩn cấp)</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label>Ngày phát hiện</label>
              <div className="input-wrapper glass">
                <Calendar size={18} />
                <input type="date" required />
              </div>
            </div>
            <div className="input-group full">
              <label>Mô tả tình trạng lỗi</label>
              <div className="input-wrapper glass textarea">
                <textarea placeholder="Mô tả chi tiết sự cố..." required></textarea>
              </div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Hủy</button>
            <button type="submit" className="btn-save-premium danger">
              <Zap size={20} />
              <span>Gửi yêu cầu</span>
            </button>
          </div>
        </form>
      </Modal>
      {isSuccess && <SuccessMsg msg="Phiếu yêu cầu đã được gửi đến bộ phận kỹ thuật." />}
      <style jsx>{formStyles}</style>
    </>
  );
};

export const TransferModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => { setIsSuccess(false); onClose(); }, 2000);
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Khởi tạo điều chuyển tài sản">
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group full">
              <label>Tài sản cần chuyển</label>
              <div className="input-wrapper glass">
                <Box size={18} />
                <input type="text" placeholder="Nhập mã hoặc tên tài sản..." required />
              </div>
            </div>
            <div className="input-group">
              <label>Nơi đi (Hiện tại)</label>
              <div className="input-wrapper glass disabled">
                <MapPin size={18} />
                <input type="text" value="Kho trung tâm" disabled />
              </div>
            </div>
            <div className="input-group">
              <label>Nơi đến (Đích)</label>
              <div className="input-wrapper glass">
                <ArrowRightLeft size={18} />
                <select required>
                  <option value="">Chọn khoa phòng nhận...</option>
                  <option>Khoa ICU</option>
                  <option>Phòng Mổ</option>
                  <option>Khoa Nhi</option>
                </select>
              </div>
            </div>
            <div className="input-group full">
              <label>Lý do điều chuyển</label>
              <div className="input-wrapper glass">
                <ClipboardList size={18} />
                <input type="text" placeholder="VD: Thay thế thiết bị hỏng, bàn giao mới..." required />
              </div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Hủy</button>
            <button type="submit" className="btn-save-premium">
              <span>Xác nhận điều chuyển</span>
            </button>
          </div>
        </form>
      </Modal>
      {isSuccess && <SuccessMsg msg="Lệnh điều chuyển đã được tạo thành công." />}
      <style jsx>{formStyles}</style>
    </>
  );
};

export const StockModal = ({ isOpen, onClose, type }: { isOpen: boolean, onClose: () => void, type: 'in' | 'out' }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => { setIsSuccess(false); onClose(); }, 2000);
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={type === 'in' ? "Nhập kho vật tư" : "Xuất kho vật tư"}>
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group full">
              <label>Vật tư / Hàng hóa</label>
              <div className="input-wrapper glass">
                <Package size={18} />
                <input type="text" placeholder="Tìm tên vật tư..." required />
              </div>
            </div>
            <div className="input-group">
              <label>Số lượng</label>
              <div className="input-wrapper glass">
                <Tag size={18} />
                <input type="number" placeholder="0" required />
              </div>
            </div>
            <div className="input-group">
              <label>Đơn vị tính</label>
              <div className="input-wrapper glass disabled">
                <input type="text" value="Cái/Đôi/Hộp" disabled />
              </div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Hủy</button>
            <button type="submit" className={`btn-save-premium ${type === 'out' ? 'warning' : ''}`}>
              <span>{type === 'in' ? "Xác nhận nhập" : "Xác nhận xuất"}</span>
            </button>
          </div>
        </form>
      </Modal>
      {isSuccess && <SuccessMsg msg={type === 'in' ? "Hàng đã được nhập kho thành công." : "Hàng đã được xuất khỏi kho."} />}
      <style jsx>{formStyles}</style>
    </>
  );
};


export const AssetDetailsModal = ({ isOpen, onClose, asset }: { isOpen: boolean, onClose: () => void, asset: any }) => {
  if (!asset) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết Tài sản: ${asset.code}`}>
      <div className="details-v3-content">
        <div className="details-v3-grid">
          <div className="details-v3-left">
            <div className="info-main-v3 card">
              <div className="info-row-v3">
                <span className="label">Mã tài sản</span>
                <p className="value code">{asset.code}</p>
              </div>
              <div className="info-row-v3">
                <span className="label">Tên thiết bị</span>
                <p className="value title">{asset.name}</p>
              </div>
              <div className="info-row-v3">
                <span className="label">Khoa phòng</span>
                <p className="value"><MapPin size={16} color="#3b82f6" /> {asset.dept}</p>
              </div>
            </div>

            <div className="info-extra-v3">
              <div className="info-pill-v3">
                <span className="label">Loại thiết bị</span>
                <p>{asset.category || asset.type}</p>
              </div>
              <div className="info-pill-v3">
                <span className="label">Trạng thái</span>
                <p className="status-good">{asset.status}</p>
              </div>
            </div>
          </div>

          <div className="details-v3-right">
            <div className="qr-v3-container card">
              <div className="qr-v3-box">
                <div className="qr-v3-frame">
                  <QrCode size={160} strokeWidth={1.5} color="#0f172a" />
                  <div className="qr-v3-logo">
                    <Image src="/logo.png" alt="LC" width={32} height={32} />
                  </div>
                </div>
              </div>
              <p className="qr-v3-hint">Quét mã để truy xuất nhanh thông tin bảo trì</p>
              <button className="btn-v3-print-qr">
                <Printer size={18} />
                <span>IN MÃ TÀI SẢN</span>
              </button>
            </div>
          </div>
        </div>

        <div className="history-v3-section">
          <h4><History size={18} color="#3b82f6" /> Nhật ký vận hành gần đây</h4>
          <div className="history-v3-list">
            <div className="history-v3-item">
              <div className="h-dot"></div>
              <div className="h-info">
                <span className="h-date">10/05/2026</span>
                <p>Kiểm tra định kỳ bởi <b>KTV. Nguyễn Văn A</b> - Tình trạng: Tốt</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .details-v3-grid { display: grid; grid-template-columns: 1fr 280px; gap: 2rem; margin-bottom: 2.5rem; }
        .info-main-v3 { padding: 2rem; display: flex; flex-direction: column; gap: 1.5rem; background: #f8fafc; border-radius: 24px; border: 1px solid #e2e8f0; }
        .info-row-v3 { display: flex; flex-direction: column; gap: 0.5rem; }
        .info-row-v3 .label { font-size: 0.8rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; }
        .info-row-v3 .value { font-size: 1.1rem; font-weight: 700; color: #1e293b; display: flex; align-items: center; gap: 0.5rem; }
        .info-row-v3 .value.code { color: #3b82f6; font-family: monospace; letter-spacing: 1px; }
        .info-row-v3 .value.title { font-size: 1.4rem; color: #0f172a; line-height: 1.3; font-weight: 900; }

        .info-extra-v3 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
        .info-pill-v3 { padding: 1.25rem; border-radius: 18px; background: #fff; border: 1px solid #e2e8f0; }
        .info-pill-v3 .label { font-size: 0.7rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px; display: block; }
        .info-pill-v3 p { font-weight: 700; color: #1e293b; }
        .info-pill-v3 p.status-good { color: #10b981; }

        .qr-v3-container { padding: 2rem; display: flex; flex-direction: column; align-items: center; gap: 1.5rem; background: #fff; border-radius: 28px; border: 1px solid #e2e8f0; }
        .qr-v3-box { position: relative; padding: 1rem; background: #fff; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
        .qr-v3-frame { position: relative; }
        .qr-v3-logo { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); padding: 6px; background: #fff; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        .qr-v3-hint { font-size: 0.75rem; color: #94a3b8; font-weight: 700; text-align: center; line-height: 1.4; }
        
        .btn-v3-print-qr { width: 100%; height: 50px; background: #f1f5f9; border: none; border-radius: 14px; color: #1e293b; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 0.75rem; cursor: pointer; transition: 0.3s; }
        .btn-v3-print-qr:hover { background: #e2e8f0; color: #0f172a; }

        .history-v3-section h4 { font-size: 1rem; font-weight: 800; color: #1e293b; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.75rem; }
        .history-v3-list { display: flex; flex-direction: column; gap: 1rem; }
        .history-v3-item { display: flex; gap: 1rem; }
        .h-dot { width: 10px; height: 10px; border-radius: 50%; background: #3b82f6; margin-top: 6px; border: 2px solid #fff; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1); }
        .h-date { font-size: 0.75rem; font-weight: 800; color: #94a3b8; margin-bottom: 2px; display: block; }
        .h-info p { font-size: 0.9rem; color: #475569; font-weight: 500; }
        .h-info b { color: #1e293b; }
      `}</style>
    </Modal>
  );
};

export const AuditSessionModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);
  const [auditMode, setAuditMode] = useState('full');
  const [scannedCount, setScannedCount] = useState(0);
  const [totalItems] = useState(450);

  const startScanning = () => {
    setStep(2);
    let p = 0;
    const interval = setInterval(() => {
      p += 4;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => { setStep(3); }, 500);
      }
    }, 40);
  };

  const handleFinishScan = () => {
    setStep(4);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quy Trình Kiểm Kê Tài Sản Chuyên Nghiệp">
      <div className="audit-flow">
        {step === 1 && (
          <div className="audit-step-1">
            <div className="audit-intro">
              <div className="intro-icon"><Scanner size={40} color="#3b82f6" /></div>
              <h3>Thiết lập đợt kiểm kê</h3>
              <p>Hệ thống sẽ tải danh mục tài sản dựa trên cấu hình bạn chọn bên dưới.</p>
            </div>
            <div className="modal-form">
              <div className="form-grid">
                <div className="input-group full">
                  <label>Đơn vị / Khoa phòng kiểm kê</label>
                  <div className="input-wrapper">
                    <MapPin size={18} />
                    <select>
                      <option>Tất cả các khoa phòng</option>
                      <option>Khoa Hồi sức tích cực (ICU)</option>
                      <option>Khoa Cấp cứu</option>
                      <option>Phòng Vật tư - Trang thiết bị</option>
                      <option>Trung tâm Chẩn đoán hình ảnh</option>
                    </select>
                  </div>
                </div>
                <div className="input-group">
                  <label>Phân loại thiết bị</label>
                  <div className="input-wrapper">
                    <Box size={18} />
                    <select>
                      <option>Tất cả thiết bị</option>
                      <option>Thiết bị Duy trì sự sống</option>
                      <option>Thiết bị Chẩn đoán</option>
                      <option>Cơ sở hạ tầng & CNTT</option>
                    </select>
                  </div>
                </div>
                <div className="input-group">
                  <label>Loại hình kiểm kê</label>
                  <div className="input-wrapper">
                    <Zap size={18} />
                    <select value={auditMode} onChange={(e) => setAuditMode(e.target.value)}>
                      <option value="full">Định kỳ (Toàn bộ 100%)</option>
                      <option value="quick">Xác suất (Theo mẫu 10%)</option>
                      <option value="spot">Đột xuất (Theo danh sách chỉ định)</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="form-actions" style={{ border: 'none', marginTop: '2rem' }}>
                <button className="btn-save-premium" style={{ width: '100%' }} onClick={startScanning}>
                  <PlayCircle size={20} />
                  <span>KÍCH HOẠT PHIÊN ĐỐI SOÁT</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="audit-step-2">
            <div className="scanning-ui">
              <div className="scan-anim-v3">
                <div className="scan-v3-beam"></div>
                <Scanner size={60} color="#3b82f6" />
                <div className="scan-v3-dots">
                  {[1,2,3,4].map(i => <div key={i} className="scan-dot-v3" />)}
                </div>
              </div>
              <h3>Đang trích xuất dữ liệu thực địa...</h3>
              <p>Đang chuẩn bị hồ sơ cho <b>{totalItems} thiết bị</b> tại Khoa ICU</p>
              
              <div className="audit-v3-progress-container">
                <div className="audit-v3-progress-track">
                  <div className="audit-v3-progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <div className="audit-v3-progress-info">
                  <span className="pct">{progress}%</span>
                  <span className="status">{progress < 100 ? 'Đang nạp dữ liệu...' : 'Sẵn sàng'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="audit-step-3-verification">
            <div className="audit-v3-header-mini">
              <div className="h-left">
                <div className="h-status-pulse"></div>
                <h3>Phiên: AUD-LCH-26-0012</h3>
              </div>
              <div className="h-right">
                <span>Tiến độ: <b>{scannedCount}/{totalItems}</b></span>
              </div>
            </div>

            <div className="audit-v3-active-list">
              <div className="audit-v3-item-row found">
                <div className="item-icon"><CheckCircle2 size={18} color="#10b981" /></div>
                <div className="item-details">
                  <span className="item-code">ME-ICU-0001</span>
                  <p className="item-name">Máy thở Dräger Savina 300</p>
                </div>
                <div className="item-tag good">ĐÃ KHỚP</div>
              </div>
              <div className="audit-v3-item-row found">
                <div className="item-icon"><CheckCircle2 size={18} color="#10b981" /></div>
                <div className="item-details">
                  <span className="item-code">ME-ICU-0002</span>
                  <p className="item-name">Monitor theo dõi bệnh nhân GE</p>
                </div>
                <div className="item-tag good">ĐÃ KHỚP</div>
              </div>
              <div className="audit-v3-item-row missing">
                <div className="item-icon"><AlertCircle size={18} color="#ef4444" /></div>
                <div className="item-details">
                  <span className="item-code">ME-ICU-0015</span>
                  <p className="item-name">Bơm tiêm điện B. Braun</p>
                </div>
                <div className="item-tag danger">CHƯA THẤY</div>
              </div>
            </div>

            <div className="audit-v3-scanner-mock card">
              <div className="scanner-mock-inner">
                <QrCode size={32} />
                <p>ĐANG CHỜ QUÉT MÃ QR...</p>
              </div>
            </div>

            <div className="audit-actions-v3">
              <button className="btn-v3-outline-full" onClick={() => setScannedCount(prev => Math.min(totalItems, prev + 1))}>
                <span>QUÉT GIẢ LẬP</span>
              </button>
              <button className="btn-save-premium" style={{ flex: 1 }} onClick={handleFinishScan}>
                <span>KẾT THÚC & TỔNG HỢP</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="audit-step-4-summary">
            <div className="audit-summary-head">
              <div className="summary-icon"><CheckCircle2 size={48} color="#10b981" /></div>
              <h3>Tổng hợp kết quả kiểm kê</h3>
              <p>Phiên kiểm kê hoàn tất lúc {new Date().toLocaleTimeString('vi-VN')}</p>
            </div>

            <div className="audit-stats-v4">
              <div className="stat-v4-box">
                <span className="label">TỔNG SỐ</span>
                <p className="val">450</p>
              </div>
              <div className="stat-v4-box success">
                <span className="label">TRÙNG KHỚP</span>
                <p className="val">442</p>
              </div>
              <div className="stat-v4-box danger">
                <span className="label">CHÊNH LỆCH</span>
                <p className="val">8</p>
              </div>
            </div>

            <div className="audit-remark-v4 card">
              <label>Ghi chú & Kiến nghị của Hội đồng</label>
              <textarea placeholder="Nhập nhận xét về tình trạng thực tế của tài sản..." defaultValue="Hầu hết thiết bị hoạt động tốt. Có 8 thiết bị bơm tiêm điện đang được mượn bởi khoa Nhi chưa kịp trả về."></textarea>
            </div>

            <div className="audit-actions-v3">
              <button className="btn-v3-outline-full" style={{ width: '100%' }} onClick={onClose}>
                <History size={18} />
                <span>LƯU TẠM & ĐỐI SOÁT SAU</span>
              </button>
              <button className="btn-save-premium" style={{ width: '100%' }} onClick={onClose}>
                <Save size={20} />
                <span>CHỐT SỐ LIỆU & GỬI BÁO CÁO</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .audit-flow { min-height: 520px; display: flex; flex-direction: column; justify-content: center; }
        .audit-intro { text-align: center; margin-bottom: 2.5rem; }
        .intro-icon { width: 80px; height: 80px; background: #eff6ff; border-radius: 24px; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; }
        .audit-intro h3 { font-size: 1.5rem; font-weight: 900; color: #0f172a; margin-bottom: 0.5rem; }
        .audit-intro p { color: #64748b; font-weight: 500; }

        .scanning-ui { text-align: center; padding: 2rem; }
        .scan-anim-v3 { 
          position: relative; width: 140px; height: 140px; margin: 0 auto 2.5rem; background: #f8fafc; 
          border-radius: 40px; border: 2px solid #e2e8f0; display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .scan-v3-beam {
          position: absolute; top: 0; left: 0; width: 100%; height: 60px;
          background: linear-gradient(to bottom, rgba(59, 130, 246, 0.2), transparent);
          border-top: 3px solid #3b82f6; animation: beam-move 2s infinite linear; z-index: 2;
        }
        @keyframes beam-move { from { transform: translateY(-60px); } to { transform: translateY(140px); } }
        .scan-v3-dots { position: absolute; inset: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; opacity: 0.3; }
        .scan-dot-v3 { background: #3b82f6; border-radius: 4px; }

        .audit-v3-progress-container { margin-top: 3rem; width: 100%; max-width: 400px; margin-left: auto; margin-right: auto; }
        .audit-v3-progress-track { height: 12px; background: #f1f5f9; border-radius: 100px; overflow: hidden; margin-bottom: 1rem; border: 1px solid #e2e8f0; }
        .audit-v3-progress-fill { height: 100%; background: #3b82f6; box-shadow: 0 0 20px rgba(59, 130, 246, 0.4); }
        .audit-v3-progress-info { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 800; color: #3b82f6; text-transform: uppercase; }

        .audit-v3-header-mini { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #f1f5f9; }
        .h-left { display: flex; align-items: center; gap: 0.75rem; }
        .h-status-pulse { width: 10px; height: 10px; background: #10b981; border-radius: 50%; animation: pulse-v3 1.5s infinite; }
        @keyframes pulse-v3 { 0% { opacity: 0.4; } 50% { opacity: 1; } 100% { opacity: 0.4; } }
        .h-left h3 { font-size: 1rem; font-weight: 800; color: #1e293b; }
        .h-right span { font-size: 0.85rem; color: #64748b; font-weight: 700; }
        .h-right b { color: #3b82f6; }

        .audit-v3-active-list { display: flex; flex-direction: column; gap: 0.75rem; max-height: 220px; overflow-y: auto; margin-bottom: 1.5rem; padding-right: 0.5rem; }
        .audit-v3-item-row { display: flex; align-items: center; gap: 1rem; padding: 1rem; border-radius: 14px; background: #f8fafc; border: 1px solid transparent; }
        .audit-v3-item-row.found { background: #ecfdf5; border-color: #d1fae5; }
        .audit-v3-item-row.missing { background: #fef2f2; border-color: #fee2e2; }
        .item-details { flex: 1; }
        .item-code { font-size: 0.7rem; font-weight: 800; color: #94a3b8; font-family: monospace; }
        .item-name { font-size: 0.9rem; font-weight: 700; color: #1e293b; }
        .item-tag { font-size: 0.65rem; font-weight: 900; padding: 0.25rem 0.5rem; border-radius: 6px; }
        .item-tag.good { background: #10b981; color: #fff; }
        .item-tag.danger { background: #ef4444; color: #fff; }

        .audit-v3-scanner-mock { padding: 2rem; border-radius: 20px; background: #fff; border: 2px dashed #e2e8f0; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; }
        .scanner-mock-inner { text-align: center; color: #94a3b8; font-weight: 800; font-size: 0.75rem; letter-spacing: 0.1em; }
        .scanner-mock-inner p { margin-top: 0.75rem; }

        .audit-step-4-summary { text-align: center; }
        .audit-summary-head { margin-bottom: 2rem; }
        .summary-icon { margin-bottom: 1rem; }
        .audit-summary-head h3 { font-size: 1.5rem; font-weight: 900; color: #1e293b; }
        .audit-summary-head p { color: #64748b; font-weight: 500; font-size: 0.9rem; }

        .audit-stats-v4 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem; }
        .stat-v4-box { padding: 1.5rem 1rem; border-radius: 18px; background: #f8fafc; border: 1px solid #e2e8f0; }
        .stat-v4-box.success { background: #ecfdf5; border-color: #d1fae5; }
        .stat-v4-box.danger { background: #fef2f2; border-color: #fee2e2; }
        .stat-v4-box .label { font-size: 0.65rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; display: block; margin-bottom: 0.5rem; }
        .stat-v4-box.success .label { color: #10b981; }
        .stat-v4-box.danger .label { color: #ef4444; }
        .stat-v4-box .val { font-size: 1.5rem; font-weight: 900; color: #1e293b; }

        .audit-remark-v4 { padding: 1.5rem; text-align: left; margin-bottom: 2.5rem; }
        .audit-remark-v4 label { font-size: 0.8rem; font-weight: 800; color: #475569; display: block; margin-bottom: 0.75rem; }
        .audit-remark-v4 textarea { width: 100%; height: 100px; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 1rem; font-size: 0.9rem; color: #1e293b; outline: none; resize: none; }

        .audit-actions-v3 { display: flex; flex-direction: column; gap: 1rem; }
        .btn-v3-outline-full { height: 54px; border-radius: 14px; border: 1px solid #e2e8f0; background: #fff; color: #64748b; font-weight: 700; cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center; gap: 0.75rem; }
        .btn-v3-outline-full:hover { background: #f8fafc; color: #1e293b; border-color: #3b82f6; }
      `}</style>
      <style jsx>{formStyles}</style>
    </Modal>
  );
};

export const AddDepartmentModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => { setIsSuccess(false); onClose(); }, 2000);
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Thêm Khoa / Phòng ban mới">
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group full">
              <label>Tên Khoa / Phòng / Đơn vị</label>
              <div className="input-wrapper glass">
                <LayoutGrid size={18} />
                <input type="text" placeholder="VD: Khoa Hồi sức tích cực (ICU)" required />
              </div>
            </div>
            <div className="input-group">
              <label>Mã đơn vị (Viết tắt)</label>
              <div className="input-wrapper glass">
                <Tag size={18} />
                <input type="text" placeholder="VD: ICU" required />
              </div>
            </div>
            <div className="input-group">
              <label>Vị trí (Tầng / Khu nhà)</label>
              <div className="input-wrapper glass">
                <MapPin size={18} />
                <input type="text" placeholder="VD: Tầng 3, Nhà A" required />
              </div>
            </div>
            <div className="input-group full">
              <label>Mô tả chức năng</label>
              <div className="input-wrapper glass textarea">
                <Info size={18} />
                <textarea placeholder="Nhập mô tả ngắn về chức năng của đơn vị..."></textarea>
              </div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Hủy bỏ</button>
            <button type="submit" className="btn-save-premium">
              <Save size={20} />
              <span>Lưu thông tin</span>
            </button>
          </div>
        </form>
      </Modal>
      {isSuccess && <SuccessMsg msg="Khoa / Phòng ban mới đã được thêm vào hệ thống." />}
      <style jsx>{formStyles}</style>
    </>
  );
};

export const AddUserModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => { setIsSuccess(false); onClose(); }, 2000);
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Cấp tài khoản nhân viên mới">
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group">
              <label>Họ và tên nhân viên</label>
              <div className="input-wrapper glass">
                <User size={18} />
                <input type="text" placeholder="Nhập đầy đủ họ tên..." required />
              </div>
            </div>
            <div className="input-group">
              <label>Tên đăng nhập (Username)</label>
              <div className="input-wrapper glass">
                <UserCog size={18} />
                <input type="text" placeholder="VD: nguyenvan_a" required />
              </div>
            </div>
            <div className="input-group">
              <label>Mật khẩu khởi tạo</label>
              <div className="input-wrapper glass">
                <Key size={18} />
                <input type="password" placeholder="••••••••" required />
              </div>
            </div>
            <div className="input-group">
              <label>Khoa / Phòng ban</label>
              <div className="input-wrapper glass">
                <MapPin size={18} />
                <select required>
                  <option value="">Chọn đơn vị...</option>
                  <option>Phòng Kế hoạch tổng hợp</option>
                  <option>Phòng Điều dưỡng</option>
                  <option>Khoa Cấp cứu</option>
                  <option>Khoa Nội</option>
                  <option>Phòng Vật tư - Trang thiết bị</option>
                </select>
              </div>
            </div>
            <div className="input-group full">
              <label>Vai trò & Phân quyền hệ thống</label>
              <div className="input-wrapper glass">
                <Shield size={18} />
                <select required>
                  <option value="">Chọn vai trò...</option>
                  <option value="ADMIN">ADMIN (Toàn quyền hệ thống)</option>
                  <option value="TECHNICIAN">TECHNICIAN (Quản lý kỹ thuật/bảo trì)</option>
                  <option value="NURSE">NURSE (Theo dõi/Yêu cầu thiết bị)</option>
                  <option value="MANAGER">MANAGER (Báo cáo/Thanh lý)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Hủy bỏ</button>
            <button type="submit" className="btn-save-premium">
              <UserPlus size={20} />
              <span>Tạo tài khoản</span>
            </button>
          </div>
        </form>
      </Modal>
      {isSuccess && <SuccessMsg msg="Tài khoản nhân viên đã được khởi tạo thành công." />}
      <style jsx>{formStyles}</style>
    </>
  );
};

const formStyles = `
  .modal-form { display: flex; flex-direction: column; gap: 2rem; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
  .input-group { display: flex; flex-direction: column; gap: 0.75rem; }
  .input-group.full { grid-column: span 2; }
  .input-group label { font-size: 0.8rem; font-weight: 800; color: #475569; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.25rem; }
  .input-wrapper { display: flex; align-items: center; gap: 1rem; padding: 0 1.25rem; height: 54px; border-radius: 14px; transition: all 0.2s ease; border: 1.5px solid #e2e8f0; background: #f8fafc; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); }
  .input-wrapper:focus-within { border-color: #3b82f6; background: #fff; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1); transform: translateY(-1px); }
  .input-wrapper.textarea { height: 110px; align-items: flex-start; padding: 1rem 1.25rem; }
  .input-wrapper.disabled { opacity: 0.6; background: #f1f5f9; cursor: not-allowed; border-color: #e2e8f0; }
  .input-wrapper input, .input-wrapper select, .input-wrapper textarea { background: none; border: none; color: #1e293b; width: 100%; outline: none; font-size: 0.95rem; font-weight: 600; font-family: inherit; }
  .input-wrapper select option { background: #fff; color: #1e293b; }
  .input-wrapper textarea { height: 100%; resize: none; line-height: 1.5; }
  .form-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem; padding-top: 2rem; border-top: 1px solid #f1f5f9; }
  .btn-cancel { padding: 1rem 2rem; color: #64748b; font-weight: 700; background: #f1f5f9; border-radius: 14px; border: none; cursor: pointer; transition: 0.3s; }
  .btn-cancel:hover { background: #e2e8f0; color: #1e293b; }
  .btn-save-premium { background: #3b82f6; color: #fff; padding: 1.1rem 2.5rem; border-radius: 14px; font-weight: 800; display: flex; align-items: center; gap: 0.75rem; cursor: pointer; transition: all 0.3s ease; border: none; text-transform: uppercase; letter-spacing: 0.05em; font-size: 0.9rem; }
  .btn-save-premium:hover { transform: translateY(-2px); box-shadow: 0 12px 25px rgba(59, 130, 246, 0.25); filter: brightness(1.05); }
  .btn-save-premium.danger { background: #ef4444; color: #fff; }
  .btn-save-premium.danger:hover { box-shadow: 0 12px 25px rgba(239, 68, 68, 0.2); }
  .btn-save-premium.warning { background: #f59e0b; color: #fff; }
  @media (max-width: 650px) { .form-grid { grid-template-columns: 1fr; } .input-group.full { grid-column: span 1; } }
`;
