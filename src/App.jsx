import React, { useState, useRef } from 'react';
import { INITIAL_PROFILE } from './data/initialProfile';
import { ProfileCard } from './components/ProfileCard';
import { QrModal } from './components/QrModal';
import { CheckCircle } from 'lucide-react';

export default function App() {
  const [profile] = useState(INITIAL_PROFILE);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  return (
    <div className="app-container">
      {/* Main Digital Profile Card */}
      <main className="app-main">
        <ProfileCard
          profile={profile}
          onShowToast={showToast}
          onOpenQr={() => setIsQrOpen(true)}
        />
      </main>

      {/* Developer Credits Footer */}
      <footer className="dev-footer">
        <div className="dev-footer-inner">
          <span className="dev-by-text">Developed by</span>
          <img
            src="/printo-logo.png"
            alt="Printo Cards And Technologies"
            className="dev-logo"
          />
        </div>
      </footer>

      {/* QR Code Modal */}
      <QrModal
        profile={profile}
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
        onShowToast={showToast}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notification" role="status" aria-live="polite">
          <CheckCircle size={17} color="#4ade80" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
