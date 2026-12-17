import React, { useEffect, useRef } from 'react';
import { X, Download, QrCode, Copy } from 'lucide-react';
import QRCode from 'qrcode';

export const QrModal = ({ profile, isOpen, onClose, onShowToast }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      const shareUrl = window.location.href;
      QRCode.toCanvas(
        canvasRef.current,
        shareUrl,
        {
          width: 210,
          margin: 2,
          color: {
            dark: '#09090b',
            light: '#ffffff'
          }
        },
        (error) => {
          if (error) console.error(error);
        }
      );
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleDownloadQr = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${profile.name.toLowerCase().replace(/\s+/g, '_')}_qrcode.png`;
    link.href = url;
    link.click();
    if (onShowToast) onShowToast('QR Code image downloaded');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    if (onShowToast) onShowToast('Profile link copied to clipboard');
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Profile QR Code">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'rgba(255, 49, 49, 0.14)',
            border: '1px solid rgba(255, 49, 49, 0.32)',
            color: '#ff6b6b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '14px'
          }}
        >
          <QrCode size={22} />
        </div>

        <h3 style={{ fontSize: '20px', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#fff' }}>
          Scan to Connect
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px', marginBottom: '20px' }}>
          Point a camera at the QR code to open {profile.name}&apos;s profile
        </p>

        <div
          style={{
            background: '#ffffff',
            padding: '14px',
            borderRadius: '20px',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)'
          }}
        >
          <canvas ref={canvasRef} style={{ display: 'block' }} />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '22px', width: '100%' }}>
          <button type="button" onClick={handleCopyLink} className="modal-btn modal-btn-secondary">
            <Copy size={15} />
            <span>Copy Link</span>
          </button>

          <button type="button" onClick={handleDownloadQr} className="modal-btn modal-btn-primary">
            <Download size={15} />
            <span>Save PNG</span>
          </button>
        </div>
      </div>
    </div>
  );
};
