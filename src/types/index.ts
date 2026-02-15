export type RoleId =
  | 'qishloq-xojaligi'
  | 'fermerlar-kengashi'
  | 'suv-xizmati'
  | 'karantin-himoya'
  | 'veterinariya'
  | 'irigatsiya'
  | 'energetika'
  | 'bugalteriya'
  | 'tuman-hokimi';

export interface Role {
  id: RoleId;
  name: string;
  description: string;
  icon: string;
}

export interface User {
  id: string;
  username: string;
  role: RoleId;
  roleName: string;
  lastLogin?: string;
}

export interface DashboardData {
  id: string;
  title: string;
  value: string | number;
  change?: string;
  date: string;
}

export type ReportStatus = 'draft' | 'published';

export interface Report {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  status: ReportStatus;
}

export const ROLES: Role[] = [
  {
    id: 'qishloq-xojaligi',
    name: 'Qishloq xo\'jaligi bo\'limi',
    description: 'Hosildorlik, ekin maydoni va ishlab chiqarish ko\'rsatkichlari',
    icon: '🌾',
  },
  {
    id: 'fermerlar-kengashi',
    name: 'Fermerlar kengashi',
    description: 'Fermerlar faoliyati, arizalar va hamkorlik statistikasi',
    icon: '👨‍🌾',
  },
  {
    id: 'suv-xizmati',
    name: 'Suv xizmati',
    description: 'Sug\'orish, suv ta\'minoti va iste\'mol monitoringi',
    icon: '💧',
  },
  {
    id: 'karantin-himoya',
    name: 'Karantin va himoya',
    description: 'Zararkunanda, kasalliklar va profilaktika ishlari',
    icon: '🛡️',
  },
  {
    id: 'veterinariya',
    name: 'Veterinariya',
    description: 'Chorva salomatligi va emlash bo\'yicha hisobotlar',
    icon: '🐄',
  },
  {
    id: 'irigatsiya',
    name: 'Irrigatsiya',
    description: 'Kanal, melioratsiya va infratuzilma ko\'rsatkichlari',
    icon: '🏞️',
  },
  {
    id: 'energetika',
    name: 'Energetika',
    description: 'Elektr ta\'minoti, sarf va uzilishlar monitoringi',
    icon: '⚡',
  },
  {
    id: 'bugalteriya',
    name: 'Buxgalteriya',
    description: 'Moliyaviy ko\'rsatkichlar, xarajat va tushumlar',
    icon: '📊',
  },
  {
    id: 'tuman-hokimi',
    name: 'Tuman hokimi',
    description: 'Umumiy ko\'rsatkichlar va kesimdagi yakuniy hisobotlar',
    icon: '🏛️',
  },
];
