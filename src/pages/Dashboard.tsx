import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Users, 
  UserCheck, 
  GraduationCap, 
  Calendar,
  Clock,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function Dashboard() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalStudents: 0,
    presentToday: 0,
    employeeAttendance: 0,
    totalUsers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role, full_name')
          .eq('id', user.id)
          .single();
        
        if (profile) {
          setUserRole(profile.role);
          setUserName(profile.full_name);
        }

        // Fetch stats based on role
        if (profile?.role === 'admin') {
          const { count: studentCount } = await supabase.from('students').select('*', { count: 'exact', head: true });
          const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
          
          const today = new Date().toISOString().split('T')[0];
          const { count: presentCount } = await supabase
            .from('student_attendance')
            .select('*', { count: 'exact', head: true })
            .eq('date', today)
            .eq('status', 'hadir');

          const { count: empCount } = await supabase
            .from('employee_attendance')
            .select('*', { count: 'exact', head: true })
            .eq('date', today)
            .eq('status', 'hadir');

          setStats({
            totalStudents: studentCount || 0,
            presentToday: presentCount || 0,
            employeeAttendance: empCount || 0,
            totalUsers: userCount || 0
          });
        }
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const cards = [
    { label: 'Total Siswa', value: stats.totalStudents, icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50', roles: ['admin', 'guru'] },
    { label: 'Siswa Hadir Hari Ini', value: stats.presentToday, icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50', roles: ['admin', 'guru'] },
    { label: 'Karyawan Hadir', value: stats.employeeAttendance, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50', roles: ['admin'] },
    { label: 'Total Pengguna', value: stats.totalUsers, icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50', roles: ['admin'] },
  ];

  const filteredCards = cards.filter(card => userRole && card.roles.includes(userRole));

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Selamat datang kembali, <span className="font-bold text-primary">{userName}</span>!</p>
        </div>
        <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-xl border shadow-sm">
          <Calendar className="w-5 h-5 text-primary" />
          <span className="font-medium text-gray-700">
            {format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}
          </span>
          <div className="w-px h-4 bg-gray-200 mx-2"></div>
          <Clock className="w-5 h-5 text-primary" />
          <span className="font-medium text-gray-700">{format(new Date(), 'HH:mm')}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCards.map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl ${card.bg}`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Statistik</span>
            </div>
            <p className="text-sm font-medium text-gray-500 mb-1">{card.label}</p>
            <p className="text-3xl font-bold text-gray-900">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900">Aktivitas Terbaru</h2>
              <button className="text-primary font-bold text-sm hover:underline">Lihat Semua</button>
            </div>
            <div className="space-y-6">
              {/* Placeholder for recent activities */}
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">Absensi Siswa Kelas XII RPL 1</p>
                    <p className="text-xs text-gray-500 mt-1">Oleh Guru: Budi Santoso • 10 menit yang lalu</p>
                  </div>
                  <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full">Selesai</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-primary text-white p-8 rounded-3xl shadow-xl shadow-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h3 className="text-xl font-bold mb-4 relative z-10">Informasi Penting</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6 relative z-10">
              Jangan lupa untuk melakukan absensi mandiri setiap hari sebelum pukul 08:00 WIB.
            </p>
            <button className="w-full py-3 bg-secondary text-primary font-bold rounded-xl hover:bg-white transition-colors relative z-10">
              Absen Sekarang
            </button>
          </div>

          <div className="bg-white p-8 rounded-3xl border shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <AlertCircle className="w-6 h-6 text-orange-500" />
              <h3 className="text-lg font-bold text-gray-900">Pengingat</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-sm text-gray-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>Rapat guru pukul 14:00 WIB</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>Input nilai akhir semester</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
