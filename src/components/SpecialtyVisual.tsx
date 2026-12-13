import React from 'react';
import {
  Activity,
  Ambulance,
  Baby,
  Bone,
  Brain,
  ClipboardPlus,
  Droplets,
  Ear,
  HeartHandshake,
  HeartPulse,
  ScanLine,
  Scissors,
  Smile,
  Stethoscope,
  Syringe,
  Wind,
} from 'lucide-react';
import { SpecialtyItem } from '../data/specialties';

const THEME_CONFIG: Record<
  SpecialtyItem['visualTheme'],
  { gradient: string; accent: string; badge: string; photo?: string }
> = {
  cardiac: {
    gradient: 'from-[#004448] via-[#006c28] to-[#006c28]',
    accent: '#f1624b',
    badge: '24x7 Cath Lab',
    photo: '/images/cardiac-icu.jpg',
  },
  surgery: {
    gradient: 'from-[#004448] via-[#137491] to-[#28b800]',
    accent: '#ffffff',
    badge: 'Modular OTs',
    photo: '/images/modular-ot.jpg',
  },
  imaging: {
    gradient: 'from-[#103b57] via-[#176585] to-[#40a404]',
    accent: '#ffffff',
    badge: '3T MRI & 128-CT',
    photo: '/images/imaging-mri.jpg',
  },
  ortho: {
    gradient: 'from-[#0d4d63] via-[#1b7a94] to-[#38bfd8]',
    accent: '#ffffff',
    badge: 'Joint & Spine',
  },
  critical: {
    gradient: 'from-[#0b3a4f] via-[#116480] to-[#006c28]',
    accent: '#f1624b',
    badge: '20+ ICU Beds',
    photo: '/images/cardiac-icu.jpg',
  },
  gastro: {
    gradient: 'from-[#0c4f61] via-[#167a8f] to-[#2cb5ce]',
    accent: '#ffffff',
    badge: 'Endoscopy & ERCP',
  },
  medicine: {
    gradient: 'from-[#0e4964] via-[#167391] to-[#40a404]',
    accent: '#ffffff',
    badge: 'Preventive Care',
  },
  mother: {
    gradient: 'from-[#0f546d] via-[#1f839c] to-[#49c5dc]',
    accent: '#f1624b',
    badge: 'Level III NICU',
  },
  neuro: {
    gradient: 'from-[#093852] via-[#135c7d] to-[#006c28]',
    accent: '#ffffff',
    badge: 'Brain & Spine',
  },
  renal: {
    gradient: 'from-[#0b475e] via-[#147491] to-[#26b7d2]',
    accent: '#ffffff',
    badge: 'Laser & Dialysis',
  },
  respiratory: {
    gradient: 'from-[#0d4d63] via-[#1b7a96] to-[#40a404]',
    accent: '#ffffff',
    badge: 'Sleep & Chest Lab',
  },
  emergency: {
    gradient: 'from-[#5c1c1b] via-[#992c27] to-[#e53d34]',
    accent: '#ffffff',
    badge: 'Golden Hour 24x7',
  },
  dental: {
    gradient: 'from-[#0f5169] via-[#18809c] to-[#34c1da]',
    accent: '#ffffff',
    badge: 'Digital Smile Care',
  },
  ent: {
    gradient: 'from-[#0d4a60] via-[#187792] to-[#2bb7d1]',
    accent: '#ffffff',
    badge: '4K Endoscopy',
  },
};

export const SpecialtyIcon: React.FC<{ iconName: string; className?: string }> = ({
  iconName,
  className = 'w-8 h-8',
}) => {
  switch (iconName) {
    case 'Baby':
      return <Baby className={className} />;
    case 'Ambulance':
      return <Ambulance className={className} />;
    case 'Smile':
      return <Smile className={className} />;
    case 'Ear':
      return <Ear className={className} />;
    case 'HeartPulse':
      return <HeartPulse className={className} />;
    case 'Scissors':
      return <Scissors className={className} />;
    case 'ScanLine':
      return <ScanLine className={className} />;
    case 'Bone':
      return <Bone className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Stethoscope':
      return <Stethoscope className={className} />;
    case 'ClipboardPlus':
      return <ClipboardPlus className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} />;
    case 'Brain':
      return <Brain className={className} />;
    case 'Droplets':
      return <Droplets className={className} />;
    case 'Wind':
      return <Wind className={className} />;
    case 'Syringe':
      return <Syringe className={className} />;
    default:
      return <Stethoscope className={className} />;
  }
};

export const SpecialtyCardVisual: React.FC<{
  item: SpecialtyItem;
  className?: string;
}> = ({ item, className = 'h-48' }) => {
  const cfg = THEME_CONFIG[item.visualTheme];

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${cfg.gradient} ${className}`}
    >
      {cfg.photo && (
        <img
          src={cfg.photo}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-luminosity group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      )}
      {/* Decorative clinical grid / medical pulse waves */}
      <svg
        className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
        viewBox="0 0 320 180"
        fill="none"
        preserveAspectRatio="none"
      >
        <circle cx="280" cy="25" r="70" stroke="white" strokeWidth="1.2" />
        <circle cx="280" cy="25" r="46" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
        <path
          d="M0 140 H85 L100 112 L118 158 L135 125 L148 140 H320"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Center Emblem */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center p-4 text-white">
        <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
          <SpecialtyIcon iconName={item.iconName} className="w-8 h-8 text-white" />
        </div>
        <span className="mt-3 px-3 py-0.5 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-black/25 backdrop-blur-xs border border-white/20">
          {cfg.badge}
        </span>
      </div>
    </div>
  );
};
