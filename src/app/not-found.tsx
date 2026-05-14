"use client";

import Link from 'next/link';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="glass-card card">
        <FileQuestion size={64} color="var(--warning)" />
        <h2>Asset Not Found</h2>
        <p>The requested system module or asset record could not be located in the central database.</p>
        <Link href="/" className="btn-primary">
          Return to Dashboard
        </Link>
      </div>

      <style jsx>{`
        .not-found-container {
          height: calc(100vh - 100px);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .glass-card {
          max-width: 500px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          padding: 3rem;
        }

        h2 { font-size: 1.75rem; }
        p { color: var(--text-muted); line-height: 1.6; }
        
        .btn-primary { 
          background: var(--primary); 
          color: white; 
          padding: 0.75rem 1.5rem; 
          border-radius: 10px; 
          font-weight: 600; 
          text-decoration: none;
          transition: transform 0.2s;
        }
        
        .btn-primary:hover { transform: translateY(-2px); }
      `}</style>
    </div>
  );
}
