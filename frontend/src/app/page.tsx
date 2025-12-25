'use client';

import { useEffect, useState } from 'react';
import StatusCard from '@/components/StatusCard';
import ApiDemo from '@/components/ApiDemo';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

interface HealthStatus {
  status: string;
  timestamp: string;
  service?: string;
  version?: string;
}

interface AppStatus {
  status: string;
  uptime: number;
  timestamp: string;
  memory: {
    used: string;
    total: string;
  };
}

export default function Home() {
  const [healthStatus, setHealthStatus] = useState<HealthStatus | null>(null);
  const [appStatus, setAppStatus] = useState<AppStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [healthRes, statusRes] = await Promise.all([
        fetch(`${API_URL}/health`),
        fetch(`${API_URL}/api/status`),
      ]);

      if (!healthRes.ok || !statusRes.ok) {
        throw new Error('Failed to fetch data from backend');
      }

      const healthData = await healthRes.json();
      const statusData = await statusRes.json();

      setHealthStatus(healthData);
      setAppStatus(statusData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🚀 Full-Stack Application
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            NestJS Backend + Next.js Frontend
          </p>
          <p className="text-gray-400">
            Production-ready with Docker & GitHub Actions
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <StatusCard
            title="Backend Health"
            status={healthStatus?.status || 'unknown'}
            loading={loading}
            data={healthStatus}
          />
          <StatusCard
            title="Application Status"
            status={appStatus?.status || 'unknown'}
            loading={loading}
            data={appStatus}
          />
          <StatusCard
            title="Frontend"
            status="operational"
            loading={false}
            data={{
              framework: 'Next.js 14',
              rendering: 'Client & Server',
              styling: 'Tailwind CSS',
            }}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 px-6 py-4 rounded-lg mb-8">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
            <p className="text-sm mt-2">
              Make sure the backend is running on {API_URL}
            </p>
          </div>
        )}

        {/* API Demo Section */}
        <ApiDemo apiUrl={API_URL} />

        {/* Features Section */}
        <div className="mt-12 bg-white/10 backdrop-blur-lg rounded-xl p-8">
          <h2 className="text-3xl font-bold text-white mb-6">✨ Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: '🐳', title: 'Docker', desc: 'Fully containerized application' },
              { icon: '🔄', title: 'CI/CD', desc: 'Automated with GitHub Actions' },
              { icon: '📚', title: 'Documentation', desc: 'Comprehensive docs and Swagger API' },
              { icon: '🔒', title: 'Type-Safe', desc: 'TypeScript throughout the stack' },
              { icon: '🎨', title: 'Modern UI', desc: 'Built with Tailwind CSS' },
              { icon: '🚀', title: 'Production-Ready', desc: 'Best practices and optimizations' },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition"
              >
                <span className="text-3xl">{feature.icon}</span>
                <div>
                  <h3 className="text-white font-semibold text-lg">{feature.title}</h3>
                  <p className="text-gray-300 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Links Section */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">📖 Documentation</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`${API_URL}/api`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold"
            >
              API Documentation
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition font-semibold"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
