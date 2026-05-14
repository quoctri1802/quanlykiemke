"use client";

import React from 'react';

export default function Loading() {
  return (
    <div className="loading-container">
      <div className="loader"></div>
      <p>Synchronizing Hospital Assets...</p>
      
      <style jsx>{`
        .loading-container {
          height: calc(100vh - 100px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
        }
        
        .loader {
          width: 48px;
          height: 48px;
          border: 3px solid var(--glass-border);
          border-bottom-color: var(--primary);
          border-radius: 50%;
          display: inline-block;
          box-sizing: border-box;
          animation: rotation 1s linear infinite;
        }

        p {
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-size: 0.8rem;
        }

        @keyframes rotation {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
