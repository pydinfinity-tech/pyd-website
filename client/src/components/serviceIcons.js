import {
  Activity, AppWindow, Clapperboard, CloudCog, CloudUpload, DatabaseBackup, FileText, Flag, GraduationCap, Headset,
  Laptop, LifeBuoy, Mail, MapPin, Megaphone, MonitorSmartphone, Palette, PenLine, Puzzle, Rocket, ScanSearch, Search,
  Share2, ShieldCheck, ShoppingCart, Siren, Smartphone, Target, Users, Workflow, Wrench, Server
} from 'lucide-react';

export const SEGMENT_STYLE = {
  'it-solutions': { title: 'IT Solutions', Icon: MonitorSmartphone, image: '/images/slots/career-1.jpg', accent: '#0B5CF0', deep: '#081a4d' },
  cybersecurity: { title: 'Cybersecurity', Icon: ShieldCheck, image: '/images/slots/portfolio-2.jpg', accent: '#0E9F6E', deep: '#042f24' },
  'digital-marketing': { title: 'Digital Marketing', Icon: Megaphone, image: '/images/slots/career-2.jpg', accent: '#E8590C', deep: '#4a1d06' }
};

export const TYPE_ICONS = {
  'ecommerce-websites': ShoppingCart,
  'landing-pages': Rocket,
  'website-maintenance': Wrench,
  'website-care-support': LifeBuoy,
  'web-applications': AppWindow,
  'mobile-app-mvp': Smartphone,
  'custom-software': Puzzle,
  'crm-implementation': Users,
  'process-automation': Workflow,
  'it-support': Headset,
  'cloud-server-setup': CloudUpload,
  'cloud-devops': Server,
  'website-security-baseline': ShieldCheck,
  'website-security-care': Activity,
  'vulnerability-assessment': ScanSearch,
  'endpoint-protection': Laptop,
  'security-awareness': GraduationCap,
  'backup-recovery': DatabaseBackup,
  'cloud-security-review': CloudCog,
  'incident-response': Siren,
  seo: Search,
  'google-business-profile': MapPin,
  'social-media': Share2,
  'content-writing': PenLine,
  'graphic-creatives': Palette,
  'video-editing': Clapperboard,
  'ads-management': Target,
  'campaign-setup': Flag,
  'email-marketing': Mail,
  'landing-page-copy': FileText
};
