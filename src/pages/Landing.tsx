import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Code, 
  Monitor, 
  Camera, 
  ChevronRight, 
  ArrowRight,
  School,
  Users,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Landing() {
  const majors = [
    {
      title: 'Teknik Komputer & Jaringan (TKJ)',
      description: 'Mempelajari instalasi jaringan LAN, WAN, server, dan keamanan siber.',
      icon: Monitor,
      color: 'bg-blue-500'
    },
    {
      title: 'Rekayasa Perangkat Lunak (RPL)',
      description: 'Fokus pada pengembangan aplikasi web, mobile, dan sistem informasi.',
      icon: Code,
      color: 'bg-green-500'
    },
    {
      title: 'Multimedia',
      description: 'Mempelajari desain grafis, videografi, fotografi, dan animasi 2D/3D.',
      icon: Camera,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-bold text-white text-xl">
              PU
            </div>
            <span className="text-xl font-bold tracking-tight text-primary">SMK Prima Unggul</span>
          </div>
          <Link 
            to="/login" 
            className="px-6 py-2 bg-primary text-white font-semibold rounded-full hover:bg-accent transition-colors flex items-center space-x-2"
          >
            <span>Login</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-secondary/20 text-primary font-bold rounded-full text-sm mb-6">
              Membangun Generasi Unggul
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Selamat Datang di <span className="text-primary">SMK Prima Unggul</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Sekolah kejuruan terbaik yang berfokus pada pengembangan karakter, 
              keterampilan digital, dan kesiapan kerja di era industri 4.0.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login" className="px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-accent transition-all shadow-lg shadow-primary/20 flex items-center space-x-2">
                <span>Mulai Absensi</span>
                <ChevronRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gray-200 overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/school/800/800" 
                alt="SMK Prima Unggul" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border flex items-center space-x-4">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Akreditasi</p>
                <p className="text-lg font-bold text-gray-900">A (Sangat Baik)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Siswa Aktif', value: '1,200+', icon: Users },
            { label: 'Guru & Staff', value: '85+', icon: GraduationCap },
            { label: 'Ruang Kelas', value: '40+', icon: School },
            { label: 'Tahun Berdiri', value: '2010', icon: Award },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Majors Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Program Keahlian</h2>
            <p className="text-gray-600 text-lg">
              Kami memiliki 3 jurusan unggulan yang dirancang untuk mencetak tenaga kerja profesional dan kompeten.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {majors.map((major, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all"
              >
                <div className={`w-14 h-14 ${major.color} rounded-2xl flex items-center justify-center mb-6 text-white`}>
                  <major.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{major.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {major.description}
                </p>
                <button className="text-primary font-bold flex items-center space-x-2 group">
                  <span>Selengkapnya</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-bold text-white text-xl">
                PU
              </div>
              <span className="text-2xl font-bold tracking-tight">SMK Prima Unggul</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              Mencetak generasi yang kompeten, berkarakter, dan siap bersaing di dunia kerja global.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Kontak</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Jl. Pendidikan No. 123, Jakarta</li>
              <li>(021) 1234-5678</li>
              <li>info@smkprimaunggul.sch.id</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Tautan Cepat</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/login" className="hover:text-white transition-colors">Portal Absensi</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Pendaftaran Siswa</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Berita Sekolah</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} SMK Prima Unggul. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
