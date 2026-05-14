"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Stethoscope, 
  Monitor, 
  Package, 
  Repeat, 
  Wrench, 
  ClipboardCheck, 
  FileBarChart,
  LogOut,
  ChevronRight,
  Users,
  Settings,
  ShieldCheck,
  Zap
} from 'lucide-react';
import styles from './Sidebar.module.css';
import { getCurrentUser, logout, User } from '@/utils/auth';

const menuItems = [
  { group: 'CHÍNH', items: [
    { icon: LayoutDashboard, label: 'Bảng Điều Khiển', path: '/', roles: ['ADMIN', 'TECHNICIAN', 'NURSE', 'MANAGER'] },
  ]},
  { group: 'TÀI SẢN', items: [
    { icon: Stethoscope, label: 'Thiết Bị Y Tế', path: '/assets/biomedical', roles: ['ADMIN', 'TECHNICIAN', 'MANAGER', 'NURSE'] },
    { icon: Monitor, label: 'Tài Sản CNTT', path: '/assets/it', roles: ['ADMIN', 'TECHNICIAN', 'MANAGER'] },
    { icon: Package, label: 'Vật Tư Tiêu Hao', path: '/consumables', roles: ['ADMIN', 'NURSE', 'MANAGER'] },
  ]},
  { group: 'VẬN HÀNH', items: [
    { icon: Repeat, label: 'Điều Chuyển', path: '/transfers', roles: ['ADMIN', 'MANAGER'] },
    { icon: Wrench, label: 'Bảo Trì & Sửa Chữa', path: '/maintenance', roles: ['ADMIN', 'TECHNICIAN', 'MANAGER'] },
    { icon: ClipboardCheck, label: 'Kiểm Kê Tài Sản', path: '/audit', roles: ['ADMIN', 'MANAGER'] },
  ]},
  { group: 'HỆ THỐNG', items: [
    { icon: FileBarChart, label: 'Báo Cáo & Thống Kê', path: '/reports', roles: ['ADMIN', 'MANAGER'] },
    { icon: Users, label: 'Quản Lý Nhân Sự', path: '/settings/users', roles: ['ADMIN'] },
  ]},
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser && pathname !== '/login') {
      router.push('/login');
    } else {
      setUser(currentUser);
    }
  }, [pathname, router]);

  if (pathname === '/login') return null;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>
          <Image 
            src="/logo.png" 
            alt="Logo" 
            width={60} 
            height={60} 
            className={styles.logoImg}
            priority
          />
        </div>
        <div className={styles.logoText}>
          <h2>TTYT LIÊN CHIỂU</h2>
          <span>Medical Asset v6.0</span>
        </div>
      </div>

      <nav className={styles.nav}>
        {menuItems.map((group, idx) => {
          const visibleItems = group.items.filter(item => user && item.roles.includes(user.role));
          if (visibleItems.length === 0) return null;

          return (
            <div key={idx} className={styles.navGroup}>
              <h3 className={styles.groupLabel}>{group.group}</h3>
              {visibleItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                
                return (
                  <Link 
                    key={item.path} 
                    href={item.path}
                    className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                  >
                    {isActive && <div className={styles.activeIndicator} />}
                    <Icon size={18} className={styles.icon} />
                    <span className={styles.label}>{item.label}</span>
                    {isActive && <Zap size={12} className={styles.activeZap} />}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className={styles.userProfile}>
        <div className={styles.avatar}>
          {user?.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
        </div>
        <div className={styles.userInfo}>
          <p className={styles.userName}>{user?.fullName || 'User'}</p>
          <div className={styles.roleBadge}>
            <ShieldCheck size={10} />
            <span>{user?.role}</span>
          </div>
        </div>
        <button className={styles.logoutBtn} onClick={() => { logout(); router.push('/login'); }} title="Đăng xuất">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}
