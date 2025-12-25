'use client';

import { useState } from 'react';

interface ApiDemoProps {
  apiUrl: string;
}

export default function ApiDemo({ apiUrl }: ApiDemoProps) {
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testEndpoint = async (endpoint: string) => {
    setLoading(true);
    try {
      const res = await fetch(`${apiUrl}${endpoint}`);
      const data = await res.json();
      setResponse({ endpoint, data, status: res.status });
    } catch (error) {
      setResponse({
        endpoint,
        error: error instanceof Error ? error.message : 'Unknown error',
        status: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
      <h2 className="text-3xl font-bold text-white mb-6">🧪 API Testing</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Health Check', endpoint: '/health' },
          { label: 'App Status', endpoint: '/api/status' },
          { label: 'Welcome', endpoint: '/api' },
          { label: 'Liveness', endpoint: '/health/live' },
        ].map((test) => (
          <button
            key={test.endpoint}
            onClick={() => testEndpoint(test.endpoint)}
            disabled={loading}
            className="px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg transition font-medium"
          >
            {test.label}
          </button>
        ))}
      </div>

      {response && (
        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-white">Response</h3>
            <span
              className={`px-3 py-1 rounded text-sm font-medium ${
                response.status === 200
                  ? 'bg-green-600 text-white'
                  : response.status === 'error'
                  ? 'bg-red-600 text-white'
                  : 'bg-yellow-600 text-white'
              }`}
            >
              {response.status === 'error' ? 'ERROR' : `Status: ${response.status}`}
            </span>
          </div>
          <p className="text-sm text-gray-400 mb-2">
            Endpoint: <span className="text-blue-400">{response.endpoint}</span>
          </p>
          <pre className="bg-black/50 rounded p-4 overflow-x-auto">
            <code className="text-green-400 text-sm">
              {JSON.stringify(response.data || response.error, null, 2)}
            </code>
          </pre>
        </div>
      )}

      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}
    </div>
  );
}
