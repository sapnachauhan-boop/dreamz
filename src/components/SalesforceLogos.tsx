import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
}

/**
 * Official Salesforce Cloud Vector Logo
 */
export const SalesforceCloudLogo: React.FC<LogoProps> = ({ className = "w-6 h-6" }) => {
  return (
    <svg
      viewBox="0 0 100 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Salesforce Logo"
    >
      <defs>
        <linearGradient id="sfCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00A1E0" />
          <stop offset="50%" stopColor="#0176D3" />
          <stop offset="100%" stopColor="#032D60" />
        </linearGradient>
        <linearGradient id="sfWhiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <filter id="sfShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0176D3" floodOpacity="0.3" />
        </filter>
      </defs>
      {/* Salesforce iconic multi-bubble cloud shape */}
      <path
        d="M37.5 14C43.5 14 48.6 18.2 49.8 23.9C52.5 21.5 56.1 20 60 20C68.3 20 75 26.7 75 35C75 35.8 74.9 36.6 74.8 37.4C81.8 38.8 87 45 87 52.5C87 61.1 80.1 68 71.5 68H27.5C18.4 68 11 60.6 11 51.5C11 43.1 17.3 36.2 25.4 35.2C25.8 23.4 35.5 14 47.5 14H37.5Z"
        fill="url(#sfCloudGrad)"
        filter="url(#sfShadow)"
      />
      <path
        d="M45.5 14C51.5 14 56.6 18.2 57.8 23.9C60.5 21.5 64.1 20 68 20C76.3 20 83 26.7 83 35C83 35.8 82.9 36.6 82.8 37.4C89.8 38.8 95 45 95 52.5C95 61.1 88.1 68 79.5 68H27.5C18.4 68 11 60.6 11 51.5C11 43.1 17.3 36.2 25.4 35.2C25.9 23.4 35.5 14 47.5 14Z"
        fill="url(#sfCloudGrad)"
      />
      {/* Dynamic inner highlights */}
      <path
        d="M47.5 17C37.5 17 29.2 24.5 28.5 34.5C28.2 38.5 24.5 41.5 20.5 41.5C15.8 41.5 12 45.3 12 50C12 54.7 15.8 58.5 20.5 58.5H76.5C82.3 58.5 87 53.8 87 48C87 42.5 82.8 38 77.4 37.5C74.5 37.2 72.2 34.8 72.2 31.9C72.2 25.3 66.8 20 60.2 20C57.5 20 54.9 20.9 52.9 22.5C50.5 24.4 47.1 24.1 45.1 21.8C46 19.1 46.5 18 47.5 17Z"
        fill="white"
        fillOpacity="0.15"
      />
    </svg>
  );
};

/**
 * Salesforce Official Brand Logo with Text
 */
export const SalesforceBrandBadge: React.FC<{ className?: string }> = ({ className = "h-8" }) => {
  return (
    <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-sky-950/60 border border-sky-500/30 ${className}`}>
      <SalesforceCloudLogo className="w-6 h-5 shrink-0" />
      <span className="text-xs font-black tracking-wider text-sky-300 uppercase">
        salesforce
      </span>
    </div>
  );
};

/**
 * Trailhead Official Mountain Logo
 */
export const TrailheadLogo: React.FC<LogoProps> = ({ className = "w-6 h-6" }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Salesforce Trailhead Logo"
    >
      <defs>
        <linearGradient id="thGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00A1E0" />
          <stop offset="100%" stopColor="#0176D3" />
        </linearGradient>
        <linearGradient id="thPeakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="#0B132B" stroke="#00A1E0" strokeWidth="1.5" />
      {/* Back Mountain */}
      <path d="M24 10L37 34H11L24 10Z" fill="url(#thGrad)" />
      {/* Front Mountain */}
      <path d="M33 18L43 36H23L33 18Z" fill="#032D60" fillOpacity="0.8" />
      {/* Snow Caps */}
      <path d="M24 10L28 17.5L25.5 19L24 18L22.5 19L20 17.5L24 10Z" fill="url(#thPeakGrad)" />
      <path d="M33 18L36.5 24L34.5 25.5L33 24.5L31.5 25.5L29.5 24L33 18Z" fill="url(#thPeakGrad)" />
      {/* Trail Path */}
      <path
        d="M17 34C18.5 30 22 28 24 24C26 20 29.5 18 31 14"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="2 2"
      />
    </svg>
  );
};

/**
 * Authentic Salesforce Certification Badge Component
 * Renders distinct, officially styled badges for:
 * - Platform Developer I (pdi)
 * - Administrator (admin)
 * - Platform App Builder (app-builder)
 * - Associate (associate)
 * - AI & Automation Specialist (sales-specialist)
 */
interface CertBadgeProps {
  certId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showRings?: boolean;
}

export const SalesforceCertBadge: React.FC<CertBadgeProps> = ({
  certId,
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  };

  // Badge configurations based on Salesforce Official Certification Colorway & Titles
  const getBadgeConfig = () => {
    switch (certId) {
      case 'pdi':
        return {
          code: 'DEV I',
          shortTitle: 'PLATFORM DEVELOPER I',
          category: 'DEVELOPER',
          primaryColor: '#0176D3',
          secondaryColor: '#032D60',
          accentColor: '#00A1E0',
          gradientId: 'grad-pdi',
          ringColor: '#00A1E0',
          bannerBg: '#0176D3',
          iconType: 'code',
          rankText: 'DEV'
        };
      case 'admin':
        return {
          code: 'ADM 201',
          shortTitle: 'ADMINISTRATOR',
          category: 'ADMIN',
          primaryColor: '#00A1E0',
          secondaryColor: '#032D60',
          accentColor: '#10B981',
          gradientId: 'grad-admin',
          ringColor: '#38BDF8',
          bannerBg: '#0284C7',
          iconType: 'shield',
          rankText: 'ADMIN'
        };
      case 'app-builder':
        return {
          code: 'APP BLD',
          shortTitle: 'PLATFORM APP BUILDER',
          category: 'APP BUILDER',
          primaryColor: '#4F46E5',
          secondaryColor: '#1E1B4B',
          accentColor: '#818CF8',
          gradientId: 'grad-appbuilder',
          ringColor: '#6366F1',
          bannerBg: '#4338CA',
          iconType: 'layers',
          rankText: 'BUILDER'
        };
      case 'associate':
        return {
          code: 'ASSOC',
          shortTitle: 'ASSOCIATE',
          category: 'ASSOCIATE',
          primaryColor: '#059669',
          secondaryColor: '#064E3B',
          accentColor: '#34D399',
          gradientId: 'grad-associate',
          ringColor: '#10B981',
          bannerBg: '#047857',
          iconType: 'badge',
          rankText: 'ASSOC'
        };
      case 'sales-specialist':
      default:
        return {
          code: 'AI SPEC',
          shortTitle: 'AI & AUTOMATION',
          category: 'SPECIALIST',
          primaryColor: '#7C3AED',
          secondaryColor: '#2E1065',
          accentColor: '#A78BFA',
          gradientId: 'grad-specialist',
          ringColor: '#8B5CF6',
          bannerBg: '#6D28D9',
          iconType: 'sparkles',
          rankText: 'AI SPEC'
        };
    }
  };

  const config = getBadgeConfig();

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${sizeStyles[size]} ${className}`}>
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={config.gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={config.accentColor} />
            <stop offset="60%" stopColor={config.primaryColor} />
            <stop offset="100%" stopColor={config.secondaryColor} />
          </linearGradient>
          
          <linearGradient id={`${config.gradientId}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          <filter id={`glow-${config.gradientId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Circular/Gear Frame */}
        <circle cx="60" cy="60" r="56" fill="#090E17" stroke={config.ringColor} strokeWidth="3" strokeOpacity="0.85" />
        
        {/* Subtle decorative gear teeth / ticks around perimeter */}
        <circle cx="60" cy="60" r="51" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />

        {/* Inner Shield / Crest Hexagon */}
        <path
          d="M60 14L98 27V63C98 84 60 102 60 102C60 102 22 84 22 63V27L60 14Z"
          fill={`url(#${config.gradientId})`}
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />

        {/* Top Salesforce Cloud Emblem inside Shield */}
        <g transform="translate(42, 22) scale(0.36)">
          <path
            d="M45.5 14C51.5 14 56.6 18.2 57.8 23.9C60.5 21.5 64.1 20 68 20C76.3 20 83 26.7 83 35C83 35.8 82.9 36.6 82.8 37.4C89.8 38.8 95 45 95 52.5C95 61.1 88.1 68 79.5 68H27.5C18.4 68 11 60.6 11 51.5C11 43.1 17.3 36.2 25.4 35.2C25.9 23.4 35.5 14 47.5 14Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
        </g>

        {/* "SALESFORCE" Text Arc/Top Header */}
        <text
          x="60"
          y="49"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="6.5"
          fontWeight="800"
          letterSpacing="0.8"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          SALESFORCE
        </text>

        {/* Central Credential Ribbon / Plate */}
        <path
          d="M20 54H100V71H20Z"
          fill="#0B132B"
          stroke={`url(#${config.gradientId}-gold)`}
          strokeWidth="1"
        />

        {/* Ribbon "CERTIFIED" Badge */}
        <text
          x="60"
          y="63"
          textAnchor="middle"
          fill="#FDE68A"
          fontSize="7"
          fontWeight="900"
          letterSpacing="1"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          CERTIFIED
        </text>

        <text
          x="60"
          y="69"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="4.5"
          fontWeight="700"
          letterSpacing="0.5"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {config.rankText}
        </text>

        {/* Bottom Sub-Label / Credential Specialty */}
        <text
          x="60"
          y="83"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="5.5"
          fontWeight="800"
          letterSpacing="0.3"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {config.code}
        </text>

        {/* Verified Star / Badge Check */}
        <g transform="translate(54, 88) scale(0.65)">
          <circle cx="9" cy="9" r="8" fill="#10B981" />
          <path d="M6 9L8 11L12 7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};
