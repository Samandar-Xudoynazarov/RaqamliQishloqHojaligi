import { User, DashboardData, Report } from '@/types';

const STORAGE_KEYS = {
  USER: 'dashboard_user',
  SELECTED_ROLE: 'selected_role',
  DATA: 'dashboard_data',
  REPORTS: 'dashboard_reports'
};

// Mock users for authentication
const MOCK_USERS = [
  { username: 'admin1', password: 'admin123', role: 'qishloq-xojaligi' },
  { username: 'admin2', password: 'admin123', role: 'fermerlar-kengashi' },
  { username: 'admin3', password: 'admin123', role: 'suv-xizmati' },
  { username: 'admin4', password: 'admin123', role: 'karantin-himoya' },
  { username: 'admin5', password: 'admin123', role: 'veterinariya' },
  { username: 'admin6', password: 'admin123', role: 'irigatsiya' },
  { username: 'admin7', password: 'admin123', role: 'energetika' },
  { username: 'admin8', password: 'admin123', role: 'bugalteriya' },
  { username: 'admin9', password: 'admin123', role: 'tuman-hokimi' }
];

export const storage = {
  // User authentication
  login(username: string, password: string, selectedRole: string): User | null {
    const user = MOCK_USERS.find(
      u => u.username === username && u.password === password && u.role === selectedRole
    );
    
    if (user) {
      const userData: User = {
        id: String(Date.now()),
        username: user.username,
        role: user.role,
        roleName: selectedRole,
        lastLogin: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
      return userData;
    }
    return null;
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.SELECTED_ROLE);
  },

  getUser(): User | null {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  // Selected role
  setSelectedRole(roleId: string) {
    localStorage.setItem(STORAGE_KEYS.SELECTED_ROLE, roleId);
  },

  getSelectedRole(): string | null {
    return localStorage.getItem(STORAGE_KEYS.SELECTED_ROLE);
  },

  // Dashboard data
  getData(role: string): DashboardData[] {
    const key = `${STORAGE_KEYS.DATA}_${role}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  saveData(role: string, data: DashboardData[]) {
    const key = `${STORAGE_KEYS.DATA}_${role}`;
    localStorage.setItem(key, JSON.stringify(data));
  },

  addData(role: string, item: DashboardData) {
    const data = this.getData(role);
    data.push(item);
    this.saveData(role, data);
  },

  updateData(role: string, id: string, updatedItem: Partial<DashboardData>) {
    const data = this.getData(role);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
      data[index] = { ...data[index], ...updatedItem };
      this.saveData(role, data);
    }
  },

  deleteData(role: string, id: string) {
    const data = this.getData(role);
    const filtered = data.filter(item => item.id !== id);
    this.saveData(role, filtered);
  },

  // Reports
  getReports(role: string): Report[] {
    const key = `${STORAGE_KEYS.REPORTS}_${role}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  saveReports(role: string, reports: Report[]) {
    const key = `${STORAGE_KEYS.REPORTS}_${role}`;
    localStorage.setItem(key, JSON.stringify(reports));
  },

  addReport(role: string, report: Report) {
    const reports = this.getReports(role);
    reports.push(report);
    this.saveReports(role, reports);
  },

  updateReport(role: string, id: string, updatedReport: Partial<Report>) {
    const reports = this.getReports(role);
    const index = reports.findIndex(r => r.id === id);
    if (index !== -1) {
      reports[index] = { ...reports[index], ...updatedReport };
      this.saveReports(role, reports);
    }
  },

  deleteReport(role: string, id: string) {
    const reports = this.getReports(role);
    const filtered = reports.filter(r => r.id !== id);
    this.saveReports(role, filtered);
  }
};