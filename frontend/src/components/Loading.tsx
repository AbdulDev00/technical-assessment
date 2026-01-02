export default function Loading() {
  return (
    <div className="flex items-center justify-center min-vh-100 w-full p-8">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        <p className="text-white/60 font-medium animate-pulse">Loading dashboard data...</p>
      </div>
    </div>
  );
}
