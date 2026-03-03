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

export const MOCK_DAILY_VOLUME: PrintVolume[] = [
  { date: 'Mon', bw: 450, color: 120 },
  { date: 'Tue', bw: 520, color: 150 },
  { date: 'Wed', bw: 380, color: 200 },
  { date: 'Thu', bw: 600, color: 180 },
  { date: 'Fri', bw: 480, color: 140 },
  { date: 'Sat', bw: 120, color: 40 },
  { date: 'Sun', bw: 80, color: 20 },
];

export const MOCK_USERS: UserUsage[] = [
  { id: 'U001', name: 'Rizky', department: 'Marketing', bwPrints: 120, colorPrints: 85, totalPrints: 205 },
  { id: 'U002', name: 'Helsen', department: 'Finance', bwPrints: 450, colorPrints: 10, totalPrints: 460 },
  { id: 'U003', name: 'Agung Sudrajat', department: 'Design', bwPrints: 50, colorPrints: 320, totalPrints: 370 },
  { id: 'U004', name: 'Ari', department: 'HR', bwPrints: 180, colorPrints: 45, totalPrints: 225 },
];
