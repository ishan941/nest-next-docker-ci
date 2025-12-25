interface StatusCardProps {
  title: string;
  status: string;
  loading: boolean;
  data: any;
}

export default function StatusCard({ title, status, loading, data }: StatusCardProps) {
  const getStatusColor = (status: string) => {
    if (status === 'ok' || status === 'operational' || status === 'ready' || status === 'alive') {
      return 'bg-green-500';
    }
    if (status === 'unknown' || loading) {
      return 'bg-yellow-500';
    }
    return 'bg-red-500';
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl border border-white/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(status)} animate-pulse`}></div>
          <span className="text-sm font-medium text-gray-300 capitalize">{status}</span>
        </div>
      </div>
      
      {loading ? (
        <div className="animate-pulse space-y-2">
          <div className="h-4 bg-white/20 rounded w-3/4"></div>
          <div className="h-4 bg-white/20 rounded w-1/2"></div>
        </div>
      ) : (
        <div className="space-y-2">
          {data && Object.entries(data).map(([key, value]) => (
            <div key={key} className="flex justify-between text-sm">
              <span className="text-gray-400 capitalize">{key.replace(/_/g, ' ')}:</span>
              <span className="text-gray-200 font-mono">
                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
