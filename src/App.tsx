import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AbsensiKaryawan from './pages/AbsensiKaryawan';
import AbsensiSiswa from './pages/AbsensiSiswa';
import RekapAbsensi from './pages/RekapAbsensi';
import DataSiswa from './pages/DataSiswa';
import UserManagement from './pages/UserManagement';
import Layout from './components/Layout';
import { AlertCircle, Settings } from 'lucide-react';

const isSupabaseConfigured = 
  import.meta.env.VITE_SUPABASE_URL && 
  import.meta.env.VITE_SUPABASE_ANON_KEY &&
  !import.meta.env.VITE_SUPABASE_URL.includes('your-project-id');

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-orange-100">
          <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Settings className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Konfigurasi Diperlukan</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Aplikasi membutuhkan koneksi ke <strong>Supabase</strong>. Silakan tambahkan variabel berikut ke panel <strong>Secrets</strong> di AI Studio:
          </p>
          <div className="space-y-3 text-left mb-8">
            <div className="p-3 bg-gray-50 rounded-lg border font-mono text-xs break-all">
              <span className="text-primary font-bold">VITE_SUPABASE_URL</span>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border font-mono text-xs break-all">
              <span className="text-primary font-bold">VITE_SUPABASE_ANON_KEY</span>
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl flex items-start space-x-3 text-left">
            <AlertCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-700">
              Dapatkan nilai ini dari dashboard Supabase Anda di menu <strong>Project Settings &gt; API</strong>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={!session ? <Login /> : <Navigate to="/app" />} />
        
        <Route path="/app" element={session ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="absensi-karyawan" element={<AbsensiKaryawan />} />
          <Route path="absensi-siswa" element={<AbsensiSiswa />} />
          <Route path="rekap" element={<RekapAbsensi />} />
          <Route path="data-siswa" element={<DataSiswa />} />
          <Route path="user-management" element={<UserManagement />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
