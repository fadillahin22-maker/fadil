import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  UserCheck, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  MapPin,
  Camera
} from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function AbsensiKaryawan() {
  const [loading, setLoading] = useState(false);
  const [attendance, setAttendance] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchTodayAttendance();
  }, []);

  const fetchTodayAttendance = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const { data } = await supabase
        .from('employee_attendance')
        .select('*')
        .eq('user_id', user.id)
        .eq('date', today)
        .single();
      
      setAttendance(data);
    }
  };

  const handleAttendance = async (status: string) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not found');

      const today = new Date().toISOString().split('T')[0];
      const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

      const { error } = await supabase
        .from('employee_attendance')
        .upsert({
          user_id: user.id,
          date: today,
          status: status,
          time: now,
          created_at: new Date().toISOString()
        });

      if (error) throw error;

      setSuccess(`Berhasil melakukan absensi: ${status.toUpperCase()}`);
      fetchTodayAttendance();
    } catch (err: any) {
      setError(err.message || 'Gagal melakukan absensi');
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    { id: 'hadir', label: 'Hadir', icon: CheckCircle2, color: 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100' },
    { id: 'izin', label: 'Izin', icon: AlertCircle, color: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100' },
    { id: 'sakit', label: 'Sakit', icon: AlertCircle, color: 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100' },
    { id: 'alpa', label: 'Alpa', icon: XCircle, color: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Absensi Karyawan</h1>
        <p className="text-gray-500 mt-1">Lakukan absensi mandiri harian Anda di sini.</p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Status Hari Ini</h2>
                  <p className="text-sm text-gray-500">{format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}</p>
                </div>
              </div>
              {attendance && (
                <div className="px-4 py-2 bg-green-50 text-green-600 font-bold rounded-xl flex items-center space-x-2 border border-green-100">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Sudah Absen</span>
                </div>
              )}
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center space-x-3 text-red-600 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-xl flex items-center space-x-3 text-green-600 text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <p>{success}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {statusOptions.map((status) => (
                <button
                  key={status.id}
                  disabled={loading || !!attendance}
                  onClick={() => handleAttendance(status.id)}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center justify-center space-y-3 disabled:opacity-50 disabled:cursor-not-allowed ${
                    attendance?.status === status.id 
                      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                      : status.color
                  }`}
                >
                  <status.icon className={`w-8 h-8 ${attendance?.status === status.id ? 'text-white' : ''}`} />
                  <span className="font-bold">{status.label}</span>
                </button>
              ))}
            </div>

            {attendance && (
              <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Waktu Absen</p>
                      <p className="text-lg font-bold text-gray-900">{attendance.time} WIB</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Status</p>
                      <p className="text-lg font-bold text-gray-900 capitalize">{attendance.status}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Informasi Lokasi</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Radius Sekolah</p>
                  <p className="text-xs text-gray-500 mt-1">Anda berada dalam jangkauan radius sekolah (SMK PU).</p>
                </div>
              </div>
              <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden relative border">
                <img 
                  src="https://picsum.photos/seed/map/400/225" 
                  alt="Map" 
                  className="w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 bg-primary rounded-full animate-ping"></div>
                  <div className="w-3 h-3 bg-primary rounded-full absolute"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Verifikasi Wajah</h3>
            <div className="space-y-4 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-lg">
                <Camera className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500 px-4">
                Gunakan kamera depan untuk verifikasi kehadiran.
              </p>
              <button className="w-full py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">
                Buka Kamera
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
