"use client";

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Shield, 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Key,
  RefreshCcw,
  CheckCircle2,
  XCircle,
  Lock,
  Eye,
  Settings,
  LayoutGrid,
  FileText,
  Fingerprint,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentUser, User as UserType } from '@/utils/auth';
import { AddUserModal, AddDepartmentModal } from '@/components/Modals';

const mockUsers = [
  { id: 1, fullName: 'Quản trị viên Hệ thống', username: 'admin', role: 'ADMIN', dept: 'Phòng CNTT', status: 'Active', lastLogin: '2 giờ trước' },
  { id: 2, fullName: 'Nguyễn Văn Kỹ Thuật', username: 'tech', role: 'TECHNICIAN', dept: 'Phòng Vật tư', status: 'Active', lastLogin: '1 ngày trước' },
  { id: 3, fullName: 'Lê Thị Điều Dưỡng', username: 'nurse', role: 'NURSE', dept: 'Khoa ICU', status: 'Active', lastLogin: '3 giờ trước' },
  { id: 4, fullName: 'Trần Minh Giám Đốc', username: 'manager', role: 'MANAGER', dept: 'Ban Giám đốc', status: 'Inactive', lastLogin: '1 tuần trước' },
];

const rolesPermissions = {
  'ADMIN': ['Toàn quyền hệ thống', 'Quản lý người dùng', 'Cấu hình hệ thống', 'Xem báo cáo nâng cao', 'Xóa dữ liệu'],
  'TECHNICIAN': ['Quản lý thiết bị', 'Tiếp nhận bảo trì', 'Cập nhật tình trạng sửa chữa', 'Quét mã QR'],
  'NURSE': ['Xem danh mục tài sản', 'Yêu cầu sửa chữa', 'Quản lý vật tư tiêu hao', 'Yêu cầu nhập kho'],
  'MANAGER': ['Xem báo cáo', 'Phê duyệt điều chuyển', 'Giám sát kiểm kê', 'Xuất dữ liệu Excel'],
};

const permissionModules = [
  { id: 'assets', name: 'Quản lý Tài sản', permissions: ['Xem', 'Thêm mới', 'Sửa', 'Xóa', 'Bàn giao'] },
  { id: 'maintenance', name: 'Quản lý Bảo trì', permissions: ['Xem', 'Tạo phiếu', 'Tiếp nhận', 'Hoàn tất'] },
  { id: 'users', name: 'Quản lý Nhân sự', permissions: ['Xem', 'Thêm', 'Phân quyền', 'Khóa'] },
];

export default function UserManagementPage() {
  const [user, setUser] = useState<UserType | null>(null);
  const [activeTab, setActiveTab] = useState<'users' | 'roles'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [isAddDeptOpen, setIsAddDeptOpen] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const getRoleIcon = (role: string) => {
    switch(role) {
      case 'ADMIN': return <ShieldCheck size={18} color="#10b981" />;
      case 'TECHNICIAN': return <Shield size={18} color="#3b82f6" />;
      case 'NURSE': return <Shield size={18} color="#f59e0b" />;
      default: return <ShieldAlert size={18} color="#94a3b8" />;
    }
  };

  if (user?.role !== 'ADMIN') {
    return (
      <div className="v6-error-overlay">
        <ShieldAlert size={64} color="var(--danger)" />
        <h2>Truy cập bị từ chối</h2>
        <p>Bạn không có quyền quản trị để truy cập trang này.</p>
      </div>
    );
  }

  return (
    <motion.div 
      className="page-v3-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <header className="page-v3-header">
        <div className="header-v3-left">
          <div className="v3-breadcrumb">Hệ thống / Quản trị viên</div>
          <h1>Quản Lý Nhân Sự & Phân Quyền</h1>
        </div>
        <div className="header-v3-right">
          <div className="v3-tabs-premium glass">
            <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>DANH SÁCH</button>
            <button className={activeTab === 'roles' ? 'active' : ''} onClick={() => setActiveTab('roles')}>MA TRẬN QUYỀN</button>
          </div>
          <div className="header-actions-v3">
            <button className="btn-v3-outline-glow" onClick={() => setIsAddDeptOpen(true)}>
              <LayoutGrid size={18} />
              <span>THÊM KHOA/PHÒNG</span>
            </button>
            <button className="btn-v3-primary-glow" onClick={() => setIsAddUserOpen(true)}>
              <UserPlus size={20} />
              <span>TẠO TÀI KHOẢN MỚI</span>
            </button>
          </div>
        </div>
      </header>

      <AddUserModal isOpen={isAddUserOpen} onClose={() => setIsAddUserOpen(false)} />
      <AddDepartmentModal isOpen={isAddDeptOpen} onClose={() => setIsAddDeptOpen(false)} />

      {activeTab === 'users' ? (
        <div className="users-v3-grid">
          <section className="users-v3-main glass-card">
            <div className="filter-v3-bar no-card">
              <div className="search-v3-box-premium glass">
                <Search size={20} className="v3-search-icon" />
                <input 
                  type="text" 
                  placeholder="Tìm nhân viên, tài khoản hoặc phòng ban..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="btn-v3-filter glass"><Filter size={18} /> <span className="btn-txt">Lọc</span></button>
            </div>

            <div className="table-v3-wrapper-premium">
              <table className="table-v3-premium">
                <thead>
                  <tr>
                    <th>Thành viên</th>
                    <th>Vai trò</th>
                    <th>Phòng ban</th>
                    <th>Trạng thái</th>
                    <th style={{ textAlign: 'right' }}>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.filter(u => u.fullName.toLowerCase().includes(searchTerm.toLowerCase())).map((u, i) => (
                    <motion.tr 
                      key={u.id} 
                      className={selectedUser?.id === u.id ? 'selected' : ''} 
                      onClick={() => setSelectedUser(u)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <td>
                        <div className="v3-user-info">
                          <div className="v3-avatar-premium">
                            {u.fullName[0]}
                            <div className="v3-avatar-glow"></div>
                          </div>
                          <div className="v3-u-details">
                            <span className="v3-user-name">{u.fullName}</span>
                            <span className="v3-u-login">@{u.username}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="v3-role-badge-premium">
                          {getRoleIcon(u.role)}
                          <span>{u.role}</span>
                        </div>
                      </td>
                      <td><span className="v3-dept-tag-premium">{u.dept}</span></td>
                      <td>
                        <div className={`v3-status-pill-v2 ${u.status === 'Active' ? 'online' : 'offline'}`}>
                          <div className="pulse-dot"></div>
                          <span>{u.status}</span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button className="v3-action-btn-premium"><MoreVertical size={16} /></button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="users-v3-sidebar-premium glass">
            <AnimatePresence mode="wait">
              {selectedUser ? (
                <motion.div 
                  key={selectedUser.id}
                  className="user-details-panel-v2"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="panel-top-v2">
                    <div className="panel-avatar-v2">
                      {selectedUser.fullName[0]}
                      <div className="online-indicator"></div>
                    </div>
                    <h3>{selectedUser.fullName}</h3>
                    <p>{selectedUser.dept}</p>
                    <div className="id-badge-premium">
                      <Fingerprint size={12} />
                      <span>UID: LC-2026-00{selectedUser.id}</span>
                    </div>
                  </div>

                  <div className="panel-divider-v2"></div>

                  <div className="panel-section-v2">
                    <div className="section-title-v2">
                      <Lock size={16} /> 
                      <span>Đặc quyền hệ thống</span>
                    </div>
                    <div className="permissions-list-v2">
                      {rolesPermissions[selectedUser.role as keyof typeof rolesPermissions]?.map((p, i) => (
                        <div key={i} className="perm-item-v2">
                          <CheckCircle2 size={14} color="#10b981" />
                          <span>{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="panel-actions-v2">
                    <button className="btn-v2-primary"><Edit size={16} /> <span className="btn-txt">Cập nhật thông tin</span></button>
                    <button className="btn-v2-outline"><Key size={16} /> <span className="btn-txt">Đổi mật khẩu</span></button>
                    <button className="btn-v2-danger"><Trash2 size={16} /> <span className="btn-txt">Khóa tài khoản</span></button>
                  </div>
                </motion.div>
              ) : (
                <div className="panel-empty-v2">
                  <div className="empty-icon-box glass">
                    <Users size={48} color="#3b82f6" />
                  </div>
                  <h3>Quản lý Nhân sự</h3>
                  <p>Chọn một nhân viên từ danh sách để quản lý hồ sơ và quyền hạn.</p>
                </div>
              )}
            </AnimatePresence>
          </aside>
        </div>
      ) : (
        <section className="roles-matrix-premium card glass">
          <div className="matrix-header-v2">
            <div className="header-text">
              <h3>Ma Trận Phân Quyền Chi Tiết</h3>
              <p>Hệ thống kiểm soát truy cập dựa trên vai trò (RBAC) cho Trung tâm Y tế.</p>
            </div>
          </div>
          
          <div className="matrix-table-wrapper-v2">
            <table className="matrix-table-v2">
              <thead>
                <tr>
                  <th>Mô-đun Chức năng</th>
                  <th>ADMIN</th>
                  <th>TECH</th>
                  <th>NURSE</th>
                  <th>MANAGER</th>
                </tr>
              </thead>
              <tbody>
                {permissionModules.map((mod) => (
                  <React.Fragment key={mod.id}>
                    <tr className="mod-header-v2">
                      <td colSpan={5}>{mod.name}</td>
                    </tr>
                    {mod.permissions.map((p) => (
                      <tr key={p}>
                        <td className="p-name-v2">{p}</td>
                        {['ADMIN', 'TECH', 'NURSE', 'MANAGER'].map((role) => (
                          <td key={role} className="check-cell-v2">
                            <div className={`v3-check-v2 ${role === 'ADMIN' || (role === 'TECH' && mod.id === 'assets') ? 'checked' : ''}`}>
                              <CheckCircle2 size={18} />
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <style jsx>{`
        .page-v3-container { display: flex; flex-direction: column; gap: 2.5rem; position: relative; }
        .page-v3-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .v3-breadcrumb { font-size: 0.75rem; text-transform: uppercase; color: #3b82f6; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .page-v3-header h1 { font-size: 2.5rem; color: #fff; letter-spacing: -0.02em; }

        .v3-tabs-premium { display: flex; padding: 5px; border-radius: 14px; border: 1px solid var(--glass-border); margin-right: 1.5rem; }
        .v3-tabs-premium button { padding: 0.75rem 1.5rem; border-radius: 10px; border: none; background: none; color: #94a3b8; font-weight: 800; font-size: 0.75rem; cursor: pointer; transition: 0.4s; }
        .v3-tabs-premium button.active { background: #3b82f6; color: #fff; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2); }

        .btn-v3-primary-glow { background: #3b82f6; color: #fff; padding: 0 2rem; height: 56px; border-radius: 16px; font-weight: 900; display: flex; align-items: center; gap: 0.85rem; border: none; cursor: pointer; box-shadow: 0 15px 35px rgba(59, 130, 246, 0.3); transition: 0.3s; }
        .btn-v3-primary-glow:hover { transform: translateY(-3px); filter: brightness(1.1); box-shadow: 0 20px 45px rgba(59, 130, 246, 0.5); }

        .header-actions-v3 { display: flex; gap: 1rem; align-items: center; }
        .btn-v3-outline-glow { background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); color: #fff; padding: 0 1.5rem; height: 56px; border-radius: 16px; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; cursor: pointer; transition: 0.3s; }
        .btn-v3-outline-glow:hover { background: rgba(255,255,255,0.08); border-color: #3b82f6; box-shadow: 0 0 20px rgba(59, 130, 246, 0.2); }

        .users-v3-grid { display: grid; grid-template-columns: 1fr 400px; gap: 2rem; }
        .glass-card { background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(20px); border-radius: 32px; border: 1px solid var(--glass-border); padding: 1.5rem; }

        .filter-v3-bar { display: flex; gap: 1.5rem; align-items: center; margin-bottom: 2rem; padding: 0.5rem; }
        .search-v3-box-premium { flex: 1; display: flex; align-items: center; gap: 1rem; padding: 0 1.5rem; height: 64px; border-radius: 18px; border: 1px solid rgba(255, 255, 255, 0.08); transition: 0.3s; }
        .search-v3-box-premium input { background: none; border: none; color: #fff; width: 100%; outline: none; font-size: 1.05rem; }
        .btn-txt { color: #fff; font-weight: 700; }

        .table-v3-wrapper-premium { overflow: hidden; border-radius: 24px; }
        .table-v3-premium { width: 100%; border-collapse: collapse; text-align: left; }
        .table-v3-premium th { padding: 1.75rem 2rem; font-size: 0.75rem; color: #64748b; text-transform: uppercase; font-weight: 800; border-bottom: 1px solid var(--glass-border); }
        .table-v3-premium td { padding: 1.75rem 2rem; border-bottom: 1px solid rgba(255, 255, 255, 0.03); }
        .table-v3-premium tr:hover td { background: rgba(255, 255, 255, 0.02); }
        .table-v3-premium tr.selected td { background: rgba(59, 130, 246, 0.05); border-left: 4px solid #3b82f6; }

        .v3-avatar-premium { width: 44px; height: 44px; border-radius: 14px; background: #3b82f6; color: #fff; font-weight: 800; display: flex; align-items: center; justify-content: center; position: relative; }
        .v3-user-name { font-weight: 700; color: #fff; font-size: 1.05rem; display: block; }
        .v3-u-login { font-size: 0.8rem; color: #64748b; }

        .v3-role-badge-premium { display: flex; align-items: center; gap: 0.75rem; font-weight: 800; font-size: 0.85rem; color: #cbd5e1; }
        .v3-dept-tag-premium { background: rgba(255,255,255,0.05); padding: 0.5rem 1rem; border-radius: 10px; font-size: 0.85rem; font-weight: 700; color: #94a3b8; }
        
        .v3-status-pill-v2 { display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.5rem 1rem; border-radius: 100px; font-size: 0.8rem; font-weight: 800; }
        .v3-status-pill-v2.online { color: #10b981; background: rgba(16, 185, 129, 0.08); }
        .v3-status-pill-v2.offline { color: #ef4444; background: rgba(239, 68, 68, 0.08); }

        .users-v3-sidebar-premium { border-radius: 32px; padding: 2.5rem; border: 1px solid var(--glass-border); background: rgba(15, 23, 42, 0.6); }
        .user-details-panel-v2 { display: flex; flex-direction: column; gap: 2.5rem; }
        .panel-top-v2 { text-align: center; }
        .panel-avatar-v2 { width: 100px; height: 100px; border-radius: 30px; background: #3b82f6; color: #fff; font-size: 2.5rem; font-weight: 900; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2); }
        
        .panel-actions-v2 { display: flex; flex-direction: column; gap: 1rem; }
        .btn-v2-primary { background: #3b82f6; color: #fff; padding: 1rem; border-radius: 16px; font-weight: 800; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.75rem; }
        .btn-v2-outline { background: none; border: 1px solid var(--glass-border); color: #fff; padding: 1rem; border-radius: 16px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.75rem; }
        .btn-v2-danger { background: rgba(239, 68, 68, 0.1); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.2); padding: 1rem; border-radius: 16px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.75rem; }

        .matrix-table-v2 th { padding: 2rem; font-size: 0.9rem; color: #3b82f6; font-weight: 900; }
        .mod-header-v2 td { background: rgba(59, 130, 246, 0.08); padding: 1.25rem 2.5rem; font-weight: 900; color: #3b82f6; text-transform: uppercase; font-size: 0.9rem; }
        .v3-check-v2.checked { color: #10b981; filter: drop-shadow(0 0 5px #10b981); }
      `}</style>
    </motion.div>
  );
}
