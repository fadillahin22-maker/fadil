import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  GraduationCap, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  Clock,
  Save,
  ChevronDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function AbsensiSiswa() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedClass, setSelectedClass] = useState('XII RPL 1');
  const [attendanceData, setAttendanceData] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const classes = ['X TKJ 1', 'X RPL 1', 'X MM 1', 'XI TKJ 1', 'XI RPL 1', 'XI MM 1', 'XII TKJ 1', 'XII RPL 1', 'XII MM 1'];

  useEffect(() => {
    fetchStudents();
  }, [selectedClass]);

  const fetchStudents = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('class', selectedClass)
      .order('name', { ascending: true });
    
    if (error) {
      console.error(error);
    } else {
      setStudents(data || []);
      // Initialize attendance data with 'hadir' as default
      const initialData: Record<string, string> = {};
      data?.forEach(student => {
        initialData[student.id] = 'hadir';
      });
      setAttendanceData(initialData);
    }
    setLoading(false);
  };

  const handleStatusChange = (studentId: string, status: string) => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const saveAttendance = async () => {
    setSaving(true);
    setSuccess(null);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not found');

      const today = new Date().toISOString().split('T')[0];
      const attendanceRecords = Object.entries(attendanceData).map(([studentId, status]) => ({
        student_id: studentId,
        teacher_id: user.id,
        date: today,
        status: status,
        created_at: new Date().toISOString()
      }));

      const { error } = await supabase
        .from('student_attendance')
        .upsert(attendanceRecords);

      if (error) throw error;

      setSuccess('Berhasil menyimpan absensi siswa hari ini.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError(err.message || 'Gagal menyimpan absensi');
    } finally {
      setSaving(false);
    }
  };

  const statusOptions = [
    { id: 'hadir', label: 'Hadir', color: 'bg-green-50 text-green-600 border-green-200' },
    { id: 'izin', label: 'Izin', color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { id: 'sakit', label: 'Sakit', color: 'bg-orange-50 text-orange-600 border-orange-200' },
    { id: 'alpa', label: 'Alpa', color: 'bg-red-50 text-red-600 border-red-200' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Absensi Siswa</h1>
          <p className="text-gray-500 mt-1">Kelola kehadiran siswa di kelas Anda.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-xl border shadow-sm">
          <Clock className="w-5 h-5 text-primary" />
          <span className="font-medium text-gray-700">
            {format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}
          </span>
        </div>
      </header>

      {success && (
        <div className="p-4 bg-green-50 border border-green-100 rounded-xl flex items-center space-x-3 text-green-600 text-sm">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center space-x-3 text-red-600 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="bg-white p-6 rounded-3xl border shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="appearance-none pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
              >
                {classes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari nama siswa..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
            <GraduationCap className="w-5 h-5" />
            <span>Total: {students.length} Siswa</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">No</th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">NIS</th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Nama Lengkap</th>
                <th className="text-center py-4 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status Kehadiran</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-gray-500 font-medium">Memuat data siswa...</p>
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center text-gray-500">
                    Tidak ada data siswa untuk kelas ini.
                  </td>
                </tr>
              ) : (
                students.map((student, index) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 text-sm text-gray-500">{index + 1}</td>
                    <td className="py-4 px-4 text-sm font-bold text-gray-700">{student.nis}</td>
                    <td className="py-4 px-4 text-sm font-medium text-gray-900">{student.name}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        {statusOptions.map((status) => (
                          <button
                            key={status.id}
                            onClick={() => handleStatusChange(student.id, status.id)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold border-2 transition-all ${
                              attendanceData[student.id] === status.id
                                ? status.id === 'hadir' ? 'bg-green-600 text-white border-green-600' :
                                  status.id === 'izin' ? 'bg-blue-600 text-white border-blue-600' :
                                  status.id === 'sakit' ? 'bg-orange-600 text-white border-orange-600' :
                                  'bg-red-600 text-white border-red-600'
                                : status.color
                            }`}
                          >
                            {status.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && students.length > 0 && (
          <div className="mt-10 flex justify-end">
            <button 
              onClick={saveAttendance}
              disabled={saving}
              className="px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-accent transition-all shadow-lg shadow-primary/20 flex items-center space-x-2 disabled:opacity-50"
            >
              {saving ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  <span>Simpan Absensi</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
