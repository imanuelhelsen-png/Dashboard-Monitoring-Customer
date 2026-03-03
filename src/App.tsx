import React, { useState } from 'react';
import { 
  Printer as PrinterIcon, 
  Droplets, 
  FileText, 
  Users, 
  Activity, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight,
  LayoutDashboard,
  Settings,
  History,
  Search,
  Bell,
  Download,
  Calendar
} from 'lucide-react';

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { MOCK_PRINTERS, MOCK_DAILY_DATA, MOCK_WEEKLY_DATA, MOCK_MONTHLY_DATA, MOCK_USERS, type Printer } from './data';
const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
        {trend && (
          <p className={cn("text-xs mt-2 font-medium", trend > 0 ? "text-emerald-600" : "text-rose-600")}>
            {trend > 0 ? '+' : ''}{trend}% from last period
          </p>
        )}
      </div>
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon size={20} className="text-white" />
      </div>
    </div>
  </motion.div>
);

const InkLevel = ({ label, percentage, color }: { label: string, percentage: number, color: string }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-xs font-medium">
      <span className="text-slate-500 uppercase tracking-wider">{label}</span>
      <span className="text-slate-900">{percentage}%</span>
    </div>
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={cn("h-full rounded-full", color)}
      />
    </div>
  </div>
);

interface PrinterCardProps {
  printer: Printer;
}

const PrinterCard: React.FC<PrinterCardProps> = ({ printer }) => (
  <motion.div 
    layout
    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"
  >
    <div className="flex justify-between items-start mb-6">
      <div className="flex gap-4">
        <div className={cn(
          "p-3 rounded-xl",
          printer.status === 'online' ? "bg-emerald-50 text-emerald-600" : 
          printer.status === 'warning' ? "bg-amber-50 text-amber-600" : "bg-rose-50 text-rose-600"
        )}>
          <PrinterIcon size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900">{printer.name}</h4>
          <p className="text-xs text-slate-500">{printer.model}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <div className={cn(
              "w-2 h-2 rounded-full",
              printer.status === 'online' ? "bg-emerald-500" : 
              printer.status === 'warning' ? "bg-amber-500" : "bg-rose-500"
            )} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {printer.status}
            </span>
          </div>
        </div>
      </div>
      <button className="text-slate-400 hover:text-slate-600 transition-colors">
        <ChevronRight size={20} />
      </button>
    </div>

    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
      <InkLevel label="Cyan" percentage={printer.inkLevels.cyan} color="bg-cyan-400" />
      <InkLevel label="Magenta" percentage={printer.inkLevels.magenta} color="bg-pink-500" />
      <InkLevel label="Yellow" percentage={printer.inkLevels.yellow} color="bg-yellow-400" />
      <InkLevel label="Black" percentage={printer.inkLevels.black} color="bg-slate-900" />
    </div>

    <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
      <div className="flex items-center gap-2 text-slate-500">
        <FileText size={14} />
        <span className="text-xs font-medium">{printer.paperCount.toLocaleString()} pages</span>
      </div>
      <span className="text-[10px] font-medium text-slate-400 uppercase">{printer.location}</span>
    </div>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [timeRange, setTimeRange] = useState('weekly');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [userSearch, setUserSearch] = useState('');

  // --- LOGIKA JAVASCRIPT UNTUK MEMILIH DATA ---
  // --- LOGIKA JAVASCRIPT UNTUK MEMILIH DATA ---
  const getChartData = () => {
    if (timeRange === 'daily') {
      return MOCK_DAILY_DATA;
    } else if (timeRange === 'monthly') {
      return MOCK_MONTHLY_DATA;
    } else if (timeRange === 'custom') {
      // Nanti di sini kita bisa melakukan filter data asli berdasarkan startDate dan endDate
      return MOCK_MONTHLY_DATA; // Sementara pakai data bulanan agar grafik tidak kosong
    } else {
      return MOCK_WEEKLY_DATA; // Default ke mingguan
    }
  };
  // --------------------------------------------

  // --- LOGIKA JAVASCRIPT UNTUK EXPORT CSV ---
  const handleExportReport = () => {
    const currentData = getChartData();
    let csvContent = "Periode,Print Hitam Putih (Lembar),Print Warna (Lembar),Total Print\n";
    
    currentData.forEach(row => {
      const total = row.bw + row.color;
      csvContent += `${row.date},${row.bw},${row.color},${total}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Laporan_Print_${timeRange}.csv`); 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  // ------------------------------------------

    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900"></div>
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
     <aside className="w-64 bg-white border-r border-slate-200 flex-col hidden lg:flex">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <Activity size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Laporan Pemakaian</h1>
          </div>

          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'printers', label: 'Printers', icon: PrinterIcon },
              { id: 'users', label: 'User Usage', icon: Users },
              { id: 'history', label: 'History', icon: History },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  activeTab === item.id 
                    ? "bg-indigo-50 text-indigo-600" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8">
          <div className="bg-slate-900 rounded-2xl p-4 text-white">
            <p className="text-xs text-slate-400 font-medium mb-1">Support Plan</p>
            <p className="text-sm font-bold mb-3">Enterprise Pro</p>
            <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-colors">
              Upgrade
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        
        {/* ========================================= */}
        {/* HALAMAN 1: DASHBOARD */}
        {/* ========================================= */}
        {activeTab === 'dashboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Header */}
            <header className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Monitoring Dashboard</h2>
                <p className="text-slate-500 text-sm">Welcome back, here's what's happening today.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search printers..."
                    className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all w-64"
                  />
                </div>
                <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-indigo-600 transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                </button>
                <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" referrerPolicy="no-referrer" />
                </div>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard title="Total Prints Today" value="1,284" icon={FileText} trend={12} color="bg-indigo-600" />
              <StatCard title="Active Printers" value="12 / 14" icon={PrinterIcon} color="bg-emerald-500" />
              <StatCard title="Low Ink Alerts" value="2" icon={Droplets} color="bg-amber-500" />
              <StatCard title="Active Users" value="48" icon={Users} trend={-5} color="bg-slate-900" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Charts Section */}
              <div className="lg:col-span-2 space-y-8">
                <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Print Volume Trends</h3>
                      <p className="text-xs text-slate-500">B&W vs. Color usage comparison</p>
                    </div>
                    {/* BAGIAN TOMBOL EXPORT DAN TIME RANGE YANG BARU */}
           {/* BAGIAN TOMBOL EXPORT DAN TIME RANGE YANG BARU */}
            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
              
              {/* === MUNCUL JIKA TOMBOL CUSTOM DIKLIK === */}
              {timeRange === 'custom' && (
                <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm animate-in fade-in zoom-in duration-200">
                  <Calendar size={14} className="text-slate-400 ml-2" />
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="text-xs text-slate-600 outline-none bg-transparent cursor-pointer"
                  />
                  <span className="text-slate-300 text-xs font-bold">-</span>
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="text-xs text-slate-600 outline-none bg-transparent cursor-pointer pr-1"
                  />
                </div>
              )}
              {/* ======================================== */}

              <div className="flex items-center gap-3">
                <button 
                  onClick={handleExportReport}
                  className="flex items-center gap-2 px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  <Download size={14} />
                  Export Data
                </button>
                
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  {/* Tambahkan kata 'custom' di dalam array di bawah ini */}
                  {['daily', 'weekly', 'monthly', 'custom'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={cn(
                        "px-3 py-1.5 rounded-md text-xs font-bold capitalize transition-all",
                        timeRange === range ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-900"
                      )}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {/* ------------------------------------- */}
                  </div>
                  
                  <div className="h-75 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getChartData()}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                        <Bar dataKey="bw" name="Black & White" fill="#1e293b" radius={[4, 4, 0, 0]} barSize={30} />
                        <Bar dataKey="color" name="Color" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={30} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Top Users by Volume</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left border-b border-slate-50">
                          <th className="pb-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">User</th>
                          <th className="pb-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Department</th>
                          <th className="pb-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">B&W</th>
                          <th className="pb-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Color</th>
                          <th className="pb-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {MOCK_USERS.map((user) => (
                          <tr key={user.id} className="group hover:bg-slate-50/50 transition-colors">
                            <td className="py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                                  {user.name.charAt(0)}
                                </div>
                                <span className="text-sm font-bold text-slate-900">{user.name}</span>
                              </div>
                            </td>
                            <td className="py-4 text-sm text-slate-500">{user.department}</td>
                            <td className="py-4 text-sm font-medium text-slate-900">{user.bwPrints}</td>
                            <td className="py-4 text-sm font-medium text-slate-900">{user.colorPrints}</td>
                            <td className="py-4">
                              <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-700">
                                {user.totalPrints}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>

              {/* Printers List Preview */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-slate-900">Printer Status</h3>
                  <button onClick={() => setActiveTab('printers')} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {MOCK_PRINTERS.map((printer) => (
                    <PrinterCard key={printer.id} printer={printer} />
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative">
                  <div className="relative z-10">
                    <h4 className="font-bold mb-2">Need more supplies?</h4>
                    <p className="text-indigo-100 text-xs mb-4">Order toner and paper with one click.</p>
                    <button className="px-4 py-2 bg-white text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-50 transition-colors">
                      Order Now
                    </button>
                  </div>
                  <Droplets className="absolute -right-4 -bottom-4 text-white/10 w-24 h-24 rotate-12" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ========================================= */}
        {/* HALAMAN 2: PRINTERS */}
        {/* ========================================= */}
        {activeTab === 'printers' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <header className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Manajemen Printer</h2>
              <p className="text-slate-500 text-sm">Lihat detail dan status semua printer yang tersedia.</p>
            </header>
            
            {/* Menampilkan semua printer dalam bentuk Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_PRINTERS.map((printer) => (
                <PrinterCard key={printer.id} printer={printer} />
              ))}
            </div>
          </motion.div>
        )}

        {/* ========================================= */}
        {/* HALAMAN 3: USER USAGE (Pemakaian Karyawan) */}
        {/* ========================================= */}
        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            
            {/* Header Halaman User */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Pemakaian Karyawan</h2>
                <p className="text-slate-500 text-sm">Pantau aktivitas cetak seluruh karyawan secara detail.</p>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Kotak Pencarian Karyawan */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Cari nama karyawan..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all w-64 shadow-sm"
                  />
                </div>
                {/* Tombol Export Khusus User */}
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm">
                  <Download size={16} />
                  Export CSV
                </button>
              </div>
            </header>

            {/* Tabel Full Karyawan */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50/50">
                    <tr className="text-left border-b border-slate-100">
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Karyawan</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Departemen</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Print Hitam Putih</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Print Warna</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Total Print</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {/* Logika Filter Pencarian */}
                    {MOCK_USERS
                      .filter(user => user.name.toLowerCase().includes(userSearch.toLowerCase()) || user.department.toLowerCase().includes(userSearch.toLowerCase()))
                      .map((user) => (
                      <tr key={user.id} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm border border-indigo-100">
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <span className="block text-sm font-bold text-slate-900">{user.name}</span>
                              <span className="block text-xs text-slate-500">ID: EMP-{user.id}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                            {user.department}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-600">{user.bwPrints} lbr</td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-600">
                          <span className={user.colorPrints > 100 ? "text-rose-500 font-bold" : ""}>
                            {user.colorPrints} lbr
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-slate-100 rounded-lg text-sm font-bold text-slate-800">
                            {user.totalPrints}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span className="text-xs font-medium text-slate-600">Aktif</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                    
                    {/* Jika pencarian tidak ditemukan */}
                    {MOCK_USERS.filter(user => user.name.toLowerCase().includes(userSearch.toLowerCase())).length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-slate-500 text-sm">
                          Tidak ada karyawan dengan nama "{userSearch}"
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            
          </motion.div>
        )}

      </main>
    </div>
  );
}