import {
  Atom,
  Box,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  GitBranch,
  Globe,
  GraduationCap,
  Image,
  Laptop,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Moon,
  Phone,
  Printer,
  Server,
  Shield,
  Sparkles,
  Star,
  Sun,
  UserRound,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Atom,
  Box,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  GitBranch,
  Globe,
  GraduationCap,
  Image,
  Laptop,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Moon,
  Phone,
  Printer,
  Server,
  Shield,
  Sparkles,
  Star,
  Sun,
  UserRound,
  Wrench,
  Zap,
};

const ICON_SIZES = {
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
};

const Icon = ({ name, size = 'md', className = '', spin = false, ...props }) => {
  const LucideIcon = ICON_MAP[name];
  if (!LucideIcon) return null;

  const px = typeof size === 'number' ? size : ICON_SIZES[size] ?? 16;

  return (
    <LucideIcon
      size={px}
      className={`cv-icon${spin ? ' cv-icon-spin' : ''}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
      {...props}
    />
  );
};

export default Icon;
