import React, { useState } from 'react';
import {
  Phone,
  Mail,
  Globe,
  UserPlus,
  QrCode,
  Share2,
  Building2,
  Check,
  Copy,
  ArrowUpRight
} from 'lucide-react';
import { downloadVCard } from '../utils/vcard';
import confetti from 'canvas-confetti';

const SocialIcon = ({ social, type, color }) => {
  const iconImg = social?.image || (typeof type === 'string' && (type.includes('/') || type.includes('.')) ? type : null);

  if (iconImg) {
    return (
      <img
        src={iconImg}
        alt={social?.name || 'Social Icon'}
        style={{ width: '24px', height: '24px', objectFit: 'contain', display: 'block' }}
      />
    );
  }

  switch (type) {
    case 'whatsapp':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={color}>
          <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.764.459 3.486 1.333 5.001L2 22l5.129-1.344c1.464.799 3.111 1.22 4.88 1.22 5.507 0 9.99-4.479 9.99-9.985 0-5.507-4.482-9.991-9.987-9.991zm5.706 14.152c-.237.667-1.378 1.282-1.916 1.344-.51.058-1.164.083-3.666-.948-3.036-1.252-4.97-4.343-5.121-4.544-.151-.202-1.22-1.625-1.22-3.1 0-1.474.773-2.198 1.047-2.496.273-.298.597-.373.796-.373.199 0 .398.003.571.01.185.008.435-.07.68.519.255.614.872 2.128.948 2.282.076.155.126.335.025.536-.1.201-.151.326-.301.502-.151.176-.317.393-.453.528-.151.15-.31.314-.134.615.176.301.782 1.291 1.677 2.089 1.15 1.026 2.121 1.344 2.422 1.495.301.151.478.126.654-.075.176-.201.753-.878.954-1.179.201-.301.402-.251.678-.151.276.1 1.756.828 2.057.979.301.151.502.226.577.352.076.126.076.727-.161 1.394z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={color}>
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 8v8M8 12h8"></path>
        </svg>
      );
  }
};

const getSocialSubtitle = (social) => {
  if (!social.url) return social.handle || 'Tap to connect';
  try {
    const parsed = new URL(social.url);
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (social.id === 'whatsapp' && segments[0]) {
      return `Message on WhatsApp · ${segments[0]}`;
    }
    if (social.id === 'instagram' && segments[0]) {
      return `@${segments[0]}`;
    }
    if (social.id === 'linkedin' && segments[1]) {
      return `in/${segments[1]}`;
    }
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return social.handle || 'Tap to open';
  }
};

const formatDisplayUrl = (url) => {
  if (!url) return '';
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
};

export const ProfileCard = ({ profile, onShowToast, onOpenQr }) => {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleSaveContact = () => {
    downloadVCard(profile);
    confetti({
      particleCount: 80,
      spread: 65,
      origin: { y: 0.7 }
    });
    if (onShowToast) {
      onShowToast(`Saved ${profile.name}'s contact (.vcf)`);
    }
  };

  const handleShareProfile = async () => {
    const shareData = {
      title: `${profile.name} — ${profile.role}`,
      text: `Connect with ${profile.name}${profile.company ? ` at ${profile.company}` : ''}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }
    onOpenQr();
  };

  const handleCopy = (key, value, label) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
    if (onShowToast) onShowToast(`${label} copied to clipboard`);
  };

  const handleSocialClick = (social) => {
    if (social.url) {
      window.open(social.url, '_blank', 'noopener,noreferrer');
      if (onShowToast) onShowToast(`Opening ${social.name}`);
    } else if (social.handle) {
      navigator.clipboard.writeText(social.handle);
      if (onShowToast) onShowToast(`Copied ${social.handle}`);
    }
  };

  const contactItems = [
    profile.phone && {
      key: 'phone',
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone}`,
      icon: Phone
    },
    profile.email && {
      key: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail
    },
    profile.website && {
      key: 'website',
      label: 'Website',
      value: formatDisplayUrl(profile.website),
      copyValue: profile.website,
      href: profile.website,
      external: true,
      icon: Globe
    }
  ].filter(Boolean);

  return (
    <div className="profile-shell">
      {/* Banner Header */}
      <div className="banner-container">
        <img
          src={profile.banner}
          alt={`${profile.name} banner`}
          className="profile-banner"
        />
        <div className="banner-overlay" />
        <div className="banner-top-bar">
          <span className="nfc-pill">
            <span className="nfc-dot" />
            NFC Card
          </span>
          <button
            type="button"
            className="banner-icon-btn"
            onClick={handleShareProfile}
            title="Share profile"
            aria-label="Share profile"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Avatar */}
      <div className="profile-avatar-wrapper">
        <div className="avatar-ring">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="profile-avatar"
          />
          {profile.verified && (
            <span className="verified-badge" title="Verified Profile" aria-label="Verified">
              <Check size={13} strokeWidth={3} />
            </span>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="profile-body">
        {/* Identity */}
        <div className="profile-identity">
          <h1 className="profile-name">{profile.name}</h1>
          <span className="profile-role-badge">{profile.role}</span>
          {profile.company && (
            <p className="profile-company">
              <Building2 size={14} />
              <span>{profile.company}</span>
            </p>
          )}
          {profile.bio && (
            <p className="profile-bio">{profile.bio}</p>
          )}
        </div>

        {/* Quick Actions Dock */}
        <div className="quick-actions-grid">
          {profile.phone && (
            <a
              href={`tel:${profile.phone}`}
              className="quick-action-tile"
              onClick={() => onShowToast && onShowToast(`Calling ${profile.phone}...`)}
            >
              <span className="quick-action-icon">
                <Phone size={17} />
              </span>
              <span className="quick-action-label">Call</span>
            </a>
          )}
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="quick-action-tile"
              onClick={() => onShowToast && onShowToast(`Emailing ${profile.email}...`)}
            >
              <span className="quick-action-icon">
                <Mail size={17} />
              </span>
              <span className="quick-action-label">Email</span>
            </a>
          )}
          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="quick-action-tile"
              onClick={() => onShowToast && onShowToast(`Opening ${formatDisplayUrl(profile.website)}`)}
            >
              <span className="quick-action-icon">
                <Globe size={17} />
              </span>
              <span className="quick-action-label">Website</span>
            </a>
          )}
          <button
            type="button"
            className="quick-action-tile"
            onClick={onOpenQr}
          >
            <span className="quick-action-icon">
              <QrCode size={17} />
            </span>
            <span className="quick-action-label">QR Code</span>
          </button>
        </div>

        {/* Primary Save Contact CTA */}
        <div className="cta-row">
          <button
            type="button"
            onClick={handleSaveContact}
            className="save-contact-btn"
          >
            <UserPlus size={18} strokeWidth={2.3} />
            <span>Save Contact</span>
          </button>
          <button
            type="button"
            onClick={onOpenQr}
            className="qr-cta-btn"
            title="Show QR Code"
            aria-label="Show QR Code"
          >
            <QrCode size={20} />
          </button>
        </div>

        {/* Direct Contact Details */}
        {contactItems.length > 0 && (
          <section aria-label="Direct contact details">
            <div className="section-header">
              <span className="section-title">Direct Contact</span>
            </div>
            <div className="contact-list">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedKey === item.key;
                return (
                  <div key={item.key} className="contact-row">
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="contact-row-link"
                    >
                      <span className="contact-row-icon">
                        <Icon size={16} />
                      </span>
                      <span className="contact-row-text">
                        <span className="contact-row-label">{item.label}</span>
                        <span className="contact-row-value">{item.value}</span>
                      </span>
                    </a>
                    <button
                      type="button"
                      className="copy-icon-btn"
                      onClick={() => handleCopy(item.key, item.copyValue || item.value, item.label)}
                      title={`Copy ${item.label}`}
                      aria-label={`Copy ${item.label}`}
                    >
                      {isCopied ? <Check size={15} color="#4ade80" /> : <Copy size={15} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Social Profiles */}
        {profile.socials?.length > 0 && (
          <section aria-label="Social profiles">
            <div className="section-header">
              <span className="section-title">Connect</span>
            </div>
            <div className="social-list">
              {profile.socials.map((social) => (
                <button
                  key={social.id}
                  type="button"
                  className="social-card"
                  onClick={() => handleSocialClick(social)}
                >
                  <div className="social-card-left">
                    <div
                      className="social-icon-badge"
                      style={{
                        backgroundColor: social.color ? `${social.color}18` : 'rgba(255, 255, 255, 0.06)',
                        borderColor: social.color ? `${social.color}38` : 'rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <SocialIcon social={social} type={social.icon} color={social.color} />
                    </div>
                    <div className="social-card-meta">
                      <span className="social-card-name">{social.name}</span>
                      <span className="social-card-sub">{getSocialSubtitle(social)}</span>
                    </div>
                  </div>
                  <span className="social-card-arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
