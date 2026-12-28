export function getTheme(code) {
  if (code === 0 || code === 1) return {
    key: 'clear',
    label: 'Cerah',
    bg: 'from-amber-100 via-orange-50 to-sky-100',
    accent: 'text-amber-700',
    card: 'bg-white/70',
    emoji: '☀️',
    activity: 'Jalan kaki sore atau cari es kopi. Vitamin D gratis hari ini.',
  }
  if (code === 2 || code === 3) return {
    key: 'cloudy',
    label: 'Berawan',
    bg: 'from-slate-100 via-slate-50 to-blue-100',
    accent: 'text-slate-700',
    card: 'bg-white/70',
    emoji: '⛅',
    activity: 'Cocok buat baca buku di kafe atau kerja di luar ruangan.',
  }
  if (code === 45 || code === 48) return {
    key: 'fog',
    label: 'Berkabut',
    bg: 'from-gray-200 via-gray-100 to-slate-100',
    accent: 'text-gray-700',
    card: 'bg-white/60',
    emoji: '🌫️',
    activity: 'Hati-hati berkendara. Mungkin waktu yang pas buat refleksi.',
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return {
    key: 'rain',
    label: 'Hujan',
    bg: 'from-blue-200 via-slate-200 to-indigo-100',
    accent: 'text-blue-800',
    card: 'bg-white/60',
    emoji: '🌧️',
    activity: 'Waktunya playlist lo-fi dan kerja fokus di dalam.',
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return {
    key: 'snow',
    label: 'Salju',
    bg: 'from-sky-100 via-white to-blue-50',
    accent: 'text-sky-800',
    card: 'bg-white/80',
    emoji: '❄️',
    activity: 'Jaket tebal. Kopi panas wajib.',
  }
  if (code >= 95) return {
    key: 'storm',
    label: 'Badai',
    bg: 'from-indigo-300 via-purple-200 to-slate-300',
    accent: 'text-indigo-900',
    card: 'bg-white/50',
    emoji: '⛈️',
    activity: 'Tetap di dalam. Jangan pegang barang logam.',
  }
  return {
    key: 'unknown',
    label: 'Tidak diketahui',
    bg: 'from-slate-100 to-slate-200',
    accent: 'text-slate-700',
    card: 'bg-white/70',
    emoji: '🌡️',
    activity: 'Cuaca aneh. Apa pun bisa terjadi.',
  }
}