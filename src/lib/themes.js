export function getTheme(code) {
  if (code === 0 || code === 1) return {
    key: 'clear',
    label: 'Clear',
    bg: 'from-amber-100 via-orange-50 to-sky-100',
    accent: 'text-amber-700',
    card: 'bg-white/70',
    emoji: '☀️',
    activity: 'Afternoon walk or iced coffee run. Free vitamin D today.',
  }
  if (code === 2 || code === 3) return {
    key: 'cloudy',
    label: 'Cloudy',
    bg: 'from-slate-100 via-slate-50 to-blue-100',
    accent: 'text-slate-700',
    card: 'bg-white/70',
    emoji: '⛅',
    activity: 'Perfect for café reading or outdoor work.',
  }
  if (code === 45 || code === 48) return {
    key: 'fog',
    label: 'Foggy',
    bg: 'from-gray-200 via-gray-100 to-slate-100',
    accent: 'text-gray-700',
    card: 'bg-white/60',
    emoji: '🌫️',
    activity: 'Drive safe. Might be just the right time to reflect.',
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return {
    key: 'rain',
    label: 'Rain',
    bg: 'from-blue-200 via-slate-200 to-indigo-100',
    accent: 'text-blue-800',
    card: 'bg-white/60',
    emoji: '🌧️',
    activity: 'Time for lo-fi playlists and deep-focus work indoors.',
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return {
    key: 'snow',
    label: 'Snow',
    bg: 'from-sky-100 via-white to-blue-50',
    accent: 'text-sky-800',
    card: 'bg-white/80',
    emoji: '❄️',
    activity: 'Thick jacket. Hot coffee is a must.',
  }
  if (code >= 95) return {
    key: 'storm',
    label: 'Stormy',
    bg: 'from-indigo-300 via-purple-200 to-slate-300',
    accent: 'text-indigo-900',
    card: 'bg-white/50',
    emoji: '⛈️',
    activity: 'Stay inside. Do not touch metal objects.',
  }
  return {
    key: 'unknown',
    label: 'Unknown',
    bg: 'from-slate-100 to-slate-200',
    accent: 'text-slate-700',
    card: 'bg-white/70',
    emoji: '🌡️',
    activity: 'Weird weather. Anything can happen.',
  }
}