export default function WeatherCard({ data, theme }) {
  return (
    <div
      className={`mt-10 w-full max-w-md ${theme.card} backdrop-blur rounded-2xl p-6 shadow-lg transition-all duration-500`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            {data.location.name}, {data.location.country}
          </p>
          <p className={`text-6xl font-bold ${theme.accent}`}>{data.temp}°</p>
          <p className="text-slate-600 mt-1">{theme.label}</p>
        </div>
        <div className="text-7xl">{theme.emoji}</div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6 text-sm text-slate-600">
        <div>💨 Wind {data.wind} km/h</div>
        <div>💧 Humidity {data.humidity}%</div>
      </div>

      <div className="mt-6 p-4 rounded-xl bg-white/50 text-slate-700 text-sm">
        <span className="font-semibold">Activities Recommend:</span> {theme.activity}
      </div>
    </div>
  )
}