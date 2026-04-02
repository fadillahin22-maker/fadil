import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Calendar, 
  ChevronDown,
  UserCheck,
  GraduationCap,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function RekapAbsensi() {
  const [activeTab, setActiveTab] = useState<'karyawan' | 'siswa'>('karyawan');
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState<any[]>([]);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    async function getRole() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        setUserRole(profile?.role || null);
        if (profile?.role === 'guru') {
          setActiveTab('siswa');
        }
      }
    }
    getRole();
  }, []);

  useEffect(() => {
    fetchRecords();
  }, [activeTab]);

  const fetchRecords = async () => {
    setLoading(true);
    if (activeTab === 'karyawan') {
      const { data, error } = await supabase
        .from('employee_attendance')
        .select('*, profiles(full_name, role)')
        .order('date', { ascending: false })
        .order('time', { ascending: false });
      
      if (error) console.error(error);
      else setRecords(data || []);
    } else {
      const { data, error } = await supabase
        .from('student_attendance')
        .select('*, students(name, nis, class), profiles(full_name)')
        .order('date', { ascending: false });
      
      if (error) console.error(error);
      else setRecords(data || []);
    }
    setLoading(false);
  };

  const tabs = [
    { id: 'karyawan', label: 'Absensi Karyawan', icon: Users, roles: ['admin'] },
    { id: 'siswa', label: 'Absensi Siswa', icon: GraduationCap, roles: ['admin', 'guru'] },
  ];

  const filteredTabs = tabs.filter(tab => userRole && tab.roles.includes(userRole));

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Rekap Absensi</h1>
          <p className="text-gray-500 mt-1">Laporan riwayat kehadiran harian.</p>
        </div>
        <button className="px-6 py-3 bg-white text-gray-700 font-bold rounded-xl border shadow-sm hover:bg-gray-50 transition-colors flex items-center space-x-2">
          <Download className="w-5 h-5 text-primary" />
          <span>Export Laporan</span>
        </button>
      </header>

      <div className="bg-white p-2 rounded-2xl border shadow-sm flex items-center space-x-2 w-fit">
        {filteredTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === tab.id 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="date" 
                className="pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari nama..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
            <FileText className="w-5 h-5" />
            <span>Total: {records.length} Data</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Tanggal</th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {activeTab === 'karyawan' ? 'Nama Karyawan' : 'Nama Siswa'}
                </th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {activeTab === 'karyawan' ? 'Role' : 'Kelas'}
                </th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Waktu/Guru</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </td>
                </tr>
              ) : records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-gray-500">Tidak ada data absensi.</td>
                </tr>
              ) : (
                records.map((record, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 text-sm font-bold text-gray-700">
                      {format(new Date(record.date), 'd MMM yyyy', { locale: id })}
                    </td>
                    <td className="py-4 px-4 text-sm font-medium text-gray-900">
                      {activeTab === 'karyawan' ? record.profiles?.full_name : record.students?.name}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-500">
                      {activeTab === 'karyawan' ? record.profiles?.role?.replace('_', ' ') : record.students?.class}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase ${
                        record.status === 'hadir' ? 'bg-green-50 text-green-600' :
                        record.status === 'izin' ? 'bg-blue-50 text-blue-600' :
                        record.status === 'sakit' ? 'bg-orange-50 text-orange-600' :
                        'bg-red-50 text-red-600'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-500">
                      {activeTab === 'karyawan' ? record.time : record.profiles?.full_name}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
