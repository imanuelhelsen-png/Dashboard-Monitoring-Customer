export interface Printer {
  id: string;
  name: string;
  model: string;
  status: 'online' | 'offline' | 'warning';
  inkLevels: {
    cyan: number;
    magenta: number;
    yellow: number;
    black: number;
  };
  paperCount: number;
  location: string;
}

export interface PrintVolume {
  date: string;
  bw: number;
  color: number;
}

export interface UserUsage {
  id: string;
  name: string;
  department: string;
  bwPrints: number;
  colorPrints: number;
  totalPrints: number;
}

export const MOCK_PRINTERS: Printer[] = [
  {
    id: 'P001',
    name: 'Office Main L1',
    model: 'HP LaserJet Enterprise M507',
    status: 'online',
    inkLevels: { cyan: 85, magenta: 70, yellow: 90, black: 45 },
    paperCount: 12450,
    location: 'Floor 1 - Reception',
  },
  {
    id: 'P002',
    name: 'Design Studio',
    model: 'Epson SureColor P800',
    status: 'warning',
    inkLevels: { cyan: 12, magenta: 15, yellow: 8, black: 60 },
    paperCount: 5200,
    location: 'Floor 2 - Creative',
  },
  {
    id: 'P003',
    name: 'Finance Dept',
    model: 'Canon imageRUNNER ADVANCE',
    status: 'online',
    inkLevels: { cyan: 95, magenta: 92, yellow: 98, black: 88 },
    paperCount: 45000,
    location: 'Floor 3 - Finance',
  },
];

// --- DATA GRAFIK HARIAN (Jam kerja) ---
export const MOCK_DAILY_DATA = [
  { date: '08:00', bw: 45, color: 10 },
  { date: '10:00', bw: 120, color: 35 },
  { date: '12:00', bw: 80, color: 15 },
  { date: '14:00', bw: 160, color: 50 },
  { date: '16:00', bw: 90, color: 20 },
];

// --- DATA GRAFIK MINGGUAN (Senin - Minggu) ---
export const MOCK_WEEKLY_DATA = [
  { date: 'Mon', bw: 450, color: 120 },
  { date: 'Tue', bw: 520, color: 150 },
  { date: 'Wed', bw: 380, color: 200 },
  { date: 'Thu', bw: 610, color: 180 },
  { date: 'Fri', bw: 480, color: 140 },
  { date: 'Sat', bw: 120, color: 40 },
  { date: 'Sun', bw: 80, color: 20 },
];

// --- DATA GRAFIK BULANAN (Minggu 1 - Minggu 4) ---
export const MOCK_MONTHLY_DATA = [
  { date: 'Week 1', bw: 1850, color: 520 },
  { date: 'Week 2', bw: 2100, color: 680 },
  { date: 'Week 3', bw: 1950, color: 490 },
  { date: 'Week 4', bw: 2400, color: 750 },
];

export const MOCK_USERS: UserUsage[] = [
  { id: 'U001', name: 'Rizky', department: 'IT', bwPrints: 120, colorPrints: 85, totalPrints: 205 },
  { id: 'U002', name: 'Helsen', department: 'IT', bwPrints: 450, colorPrints: 10, totalPrints: 460 },
  { id: 'U003', name: 'Agung Sudrajat', department: 'Sekre', bwPrints: 50, colorPrints: 320, totalPrints: 370 },
  { id: 'U004', name: 'Ari', department: 'Hunter', bwPrints: 180, colorPrints: 45, totalPrints: 225 },
  { id: 'U005', name: "Wawa", department: "BD", bwPrints: 80, colorPrints: 5, totalPrints: 85 },
  { id: 'U006', name: "Fikri", department: "Finance", bwPrints: 520, colorPrints: 15, totalPrints: 535 },
  { id: 'U007', name: "Yuni", department: "Human Capital", bwPrints: 200, colorPrints: 150, totalPrints: 350 },
  { id: 'U008', name: "Rose", department: "Legal", bwPrints: 850, colorPrints: 0, totalPrints: 850 },
];
