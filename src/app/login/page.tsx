"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { login } from '@/utils/auth';
import {
  User,
  Lock,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Building2,
  Activity,
  HeartPulse,
  ChevronRight,
  Stethoscope,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulated auth delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const users = {
      'admin': { role: 'ADMIN', name: 'Quản trị viên Hệ thống' },
      'tech': { role: 'TECHNICIAN', name: 'Kỹ thuật viên Trưởng' },
      'nurse': { role: 'NURSE', name: 'Điều dưỡng trưởng Khoa' }
    };

    if (users[username as keyof typeof users] && password === username) {
      const u = users[username as keyof typeof users];
      login({ id: username, username, role: u.role as any, fullName: u.name });

      // Immediate redirect using both router and window to ensure cross-browser stability
      router.push('/');
      setTimeout(() => {
        window.location.href = '/';
      }, 100);
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không chính xác.');
      setIsLoading(false);
    }
  };

  return (
    <div className="login-v6-root">
      {/* Cinematic Aura Background */}
      <div className="aura-bg">
        <div className="aura aura-blue"></div>
        <div className="aura aura-purple"></div>
      </div>

      <motion.div
        className="v6-outer-glass"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="v6-grid">
          <div className="v6-branding-side">
            <div className="v6-brand-inner">
              <motion.div
                className="v6-logo-box"
                whileHover={{ scale: 1.05 }}
              >
                <div className="v6-logo-white-ring">
                  <div className="v6-logo-inner">
                    <Image
                      src="/logo.png"
                      alt="Logo TTYT"
                      width={130}
                      height={130}
                      className="v6-logo-img"
                      priority
                    />
                  </div>
                </div>
                <motion.div
                  className="v6-sparkle-badge"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles size={20} color="var(--primary)" />
                </motion.div>
              </motion.div>

              <div className="v6-text-content">
                <span className="v6-sub">HỆ THỐNG QUẢN TRỊ TÀI SẢN</span>
                <h1>TRUNG TÂM Y TẾ <br /> <span>KHU VỰC LIÊN CHIỂU</span></h1>
                <div className="v6-line"></div>
                <p>Nền tảng kỹ thuật số chuyên biệt cho quản lý thiết bị y tế và hạ tầng công nghệ bệnh viện.</p>
              </div>

              <div className="v6-features">
                <div className="v6-f-item">
                  <ShieldCheck size={18} />
                  <span>Xác thực đa lớp</span>
                </div>
                <div className="v6-f-item">
                  <Activity size={18} />
                  <span>Giám sát thời gian thực</span>
                </div>
              </div>
            </div>
          </div>

          <div className="v6-form-side">
            <div className="v6-form-card">
              <div className="v6-form-header">
                <h2>Cổng Đăng Nhập</h2>
                <p>Chào mừng bạn trở lại hệ thống</p>
              </div>

              <form onSubmit={handleLogin} className="v6-form">
                <AnimatePresence>
                  {error && (
                    <motion.div
                      className="v6-error"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      <AlertCircle size={18} />
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="v6-input-field">
                  <User size={20} className="v6-input-icon" />
                  <input
                    type="text"
                    placeholder="Tên tài khoản"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                  />
                  <div className="v6-input-glow"></div>
                </div>

                <div className="v6-input-field">
                  <Lock size={20} className="v6-input-icon" />
                  <input
                    type="password"
                    placeholder="Mật khẩu bảo mật"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                  <div className="v6-input-glow"></div>
                </div>

                <div className="v6-opts">
                  <label className="v6-remember">
                    <input type="checkbox" />
                    <span>Lưu đăng nhập</span>
                  </label>
                  <a href="#">Trợ giúp bảo mật?</a>
                </div>

                <button
                  type="submit"
                  className="v6-login-btn"
                  disabled={isLoading}
                  id="login-button"
                  onClick={(e) => {
                    if (!username || !password) return;
                    // Button remains type=submit for form support, but we add a safety check
                  }}
                >
                  {isLoading ? (
                    <div className="v6-loading-ring"></div>
                  ) : (
                    <>
                      <span>ĐĂNG NHẬP NGAY</span>
                      <ChevronRight size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="v6-footer-text">
              © 2026 Trung tâm Y tế khu vực Liên Chiểu. All Rights Reserved.
            </div>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .login-v6-root {
          min-height: 100vh; width: 100%; background: #020617;
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden; padding: 20px;
        }

        .aura-bg { position: absolute; inset: 0; filter: blur(120px); opacity: 0.5; }
        .aura { position: absolute; border-radius: 50%; }
        .aura-blue { width: 600px; height: 600px; background: rgba(0, 242, 255, 0.15); top: -200px; left: -100px; animation: orbit 20s infinite linear; }
        .aura-purple { width: 500px; height: 500px; background: rgba(112, 0, 255, 0.1); bottom: -100px; right: -100px; animation: orbit 25s infinite linear reverse; }
        @keyframes orbit { from { transform: rotate(0deg) translateX(50px) rotate(0deg); } to { transform: rotate(360deg) translateX(50px) rotate(-360deg); } }

        .v6-outer-glass {
          width: 1100px; max-width: 100%; height: 750px;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(50px) saturate(200%);
          -webkit-backdrop-filter: blur(50px) saturate(200%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 60px; overflow: hidden; z-index: 10;
          box-shadow: 0 40px 120px rgba(0, 0, 0, 0.7);
        }

        .v6-grid { display: grid; grid-template-columns: 1fr 1.1fr; height: 100%; }

        .v6-branding-side {
          padding: 5rem; display: flex; align-items: center;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.03), transparent);
          border-right: 1px solid rgba(255, 255, 255, 0.05);
        }
        .v6-brand-inner { display: flex; flex-direction: column; gap: 3.5rem; }

        .v6-logo-box { position: relative; width: 160px; height: 160px; }
        .v6-logo-white-ring {
          width: 100%; height: 100%; background: white; border-radius: 50px;
          padding: 10px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
          display: flex; align-items: center; justify-content: center;
        }
        .v6-logo-inner { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
        .v6-logo-img { object-fit: contain; }
        .v6-sparkle-badge { position: absolute; top: -15px; right: -15px; width: 50px; height: 50px; background: #1e293b; border-radius: 16px; display: flex; align-items: center; justify-content: center; border: 2px solid rgba(255, 255, 255, 0.1); }

        .v6-text-content h1 { font-size: 2.75rem; font-weight: 900; line-height: 1.1; color: #fff; letter-spacing: -0.04em; }
        .v6-text-content h1 span { color: var(--primary); }
        .v6-sub { color: var(--primary); font-size: 0.85rem; font-weight: 800; letter-spacing: 0.2em; display: block; margin-bottom: 1rem; }
        .v6-line { width: 80px; height: 5px; background: var(--primary); margin: 2rem 0; border-radius: 10px; }
        .v6-text-content p { color: #94a3b8; font-size: 1.1rem; line-height: 1.6; max-width: 400px; }

        .v6-features { display: flex; gap: 2rem; }
        .v6-f-item { display: flex; align-items: center; gap: 0.75rem; color: #cbd5e1; font-size: 0.95rem; font-weight: 700; }
        .v6-f-item :global(svg) { color: var(--secondary); }

        .v6-form-side { padding: 5rem; display: flex; flex-direction: column; justify-content: space-between; align-items: center; background: rgba(0, 0, 0, 0.2); }
        .v6-form-card { width: 100%; max-width: 420px; }
        .v6-form-header h2 { font-size: 2.25rem; font-weight: 800; color: #fff; margin-bottom: 0.5rem; }
        .v6-form-header p { color: #64748b; font-size: 1rem; margin-bottom: 3.5rem; }

        .v6-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .v6-error { background: rgba(255, 75, 75, 0.1); color: #ff8080; padding: 1.25rem; border-radius: 20px; border: 1px solid rgba(255, 75, 75, 0.2); display: flex; align-items: center; gap: 1rem; font-size: 0.95rem; font-weight: 600; }

        .v6-input-field { position: relative; display: flex; align-items: center; gap: 1.25rem; padding: 0 1.75rem; height: 72px; border-radius: 24px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); transition: 0.4s; }
        .v6-input-field:focus-within { border-color: var(--primary); background: rgba(255, 255, 255, 0.06); }
        .v6-input-icon { color: #475569; transition: 0.4s; }
        .v6-input-field:focus-within .v6-input-icon { color: var(--primary); transform: scale(1.1); }
        .v6-input-field input { background: none; border: none; color: #fff; width: 100%; outline: none; font-size: 1.15rem; font-weight: 500; }
        .v6-input-glow { position: absolute; inset: 0; border-radius: 24px; pointer-events: none; transition: 0.4s; }
        .v6-input-field:focus-within .v6-input-glow { box-shadow: 0 0 30px rgba(0, 242, 255, 0.1); }

        .v6-opts { display: flex; justify-content: space-between; align-items: center; font-size: 0.95rem; padding: 0 0.5rem; }
        .v6-remember { display: flex; align-items: center; gap: 0.75rem; color: #64748b; cursor: pointer; }
        .v6-opts a { color: var(--primary); font-weight: 700; text-decoration: none; }

        .v6-login-btn { 
          height: 72px; background: var(--primary); color: #020617; border: none; border-radius: 24px;
          font-weight: 900; font-size: 1.15rem; display: flex; align-items: center; justify-content: center; gap: 1.25rem;
          cursor: pointer; transition: 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); margin-top: 1.5rem;
          box-shadow: 0 20px 40px rgba(0, 242, 255, 0.2);
        }
        .v6-login-btn:hover:not(:disabled) { transform: translateY(-5px); box-shadow: 0 25px 50px rgba(0, 242, 255, 0.4); filter: brightness(1.1); }
        .v6-login-btn:disabled { opacity: 0.7; cursor: wait; }

        .v6-footer-text { color: #334155; font-size: 0.85rem; font-weight: 700; }
        .v6-loading-ring { width: 28px; height: 28px; border: 3px solid rgba(0,0,0,0.1); border-top-color: #020617; border-radius: 50%; animation: v6-spin 0.8s linear infinite; }
        @keyframes v6-spin { to { transform: rotate(360deg); } }

        @media (max-width: 1024px) {
          .v6-outer-glass { grid-template-columns: 1fr; height: auto; border-radius: 40px; }
          .v6-branding-side { display: none; }
          .v6-form-side { padding: 3rem; }
        }
      `}</style>
    </div>
  );
}
