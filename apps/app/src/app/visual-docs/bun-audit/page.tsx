'use client';
import React, { useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Bug, TrendingUp } from 'lucide-react';
import { redirect } from 'next/navigation';

export default function BunAuditDashboard() {
  const vulnerabilities = [
    {
      package: 'tar',
      version: '<3.2.2',
      critical: 0,
      high: 2,
      moderate: 1,
      low: 0,
      issues: [
        { severity: 'high', title: 'Arbitrary File Creation/Overwrite (absolute path)' },
        { severity: 'high', title: 'Arbitrary File Creation/Overwrite on Windows' },
        { severity: 'moderate', title: 'Denial of service while parsing tar file' }
      ]
    },
    {
      package: 'dompurify',
      version: '<3.2.4',
      critical: 0,
      high: 0,
      moderate: 1,
      low: 0,
      issues: [
        { severity: 'moderate', title: 'DOMPurify allows Cross-site Scripting (XSS)' }
      ]
    },
    {
      package: 'semver',
      version: '<5.7.2',
      critical: 0,
      high: 1,
      moderate: 0,
      low: 0,
      issues: [
        { severity: 'high', title: 'Regular Expression Denial of Service' }
      ]
    },
    {
      package: 'tough-cookie',
      version: '<4.1.3',
      critical: 0,
      high: 0,
      moderate: 1,
      low: 0,
      issues: [
        { severity: 'moderate', title: 'Prototype Pollution vulnerability' }
      ]
    },
    {
      package: 'prismjs',
      version: '<1.30.0',
      critical: 0,
      high: 0,
      moderate: 1,
      low: 0,
      issues: [
        { severity: 'moderate', title: 'DOM Clobbering vulnerability' }
      ]
    },
    {
      package: 'request',
      version: '<=2.88.2',
      critical: 0,
      high: 0,
      moderate: 1,
      low: 0,
      issues: [
        { severity: 'moderate', title: 'Server-Side Request Forgery' }
      ]
    },
    {
      package: 'vite',
      version: '>=5.2.0 <5.2.14',
      critical: 0,
      high: 0,
      moderate: 8,
      low: 2,
      issues: [
        { severity: 'moderate', title: 'server.fs.deny bypass vulnerabilities (multiple)' },
        { severity: 'low', title: 'File serving and settings issues' }
      ]
    },
    {
      package: 'jsondiffpatch',
      version: '<0.7.2',
      critical: 0,
      high: 0,
      moderate: 1,
      low: 0,
      issues: [
        { severity: 'moderate', title: 'Cross-site Scripting (XSS) via HtmlFormatter' }
      ]
    },
    {
      package: 'form-data',
      version: '<2.5.4',
      critical: 1,
      high: 0,
      moderate: 0,
      low: 0,
      issues: [
        { severity: 'critical', title: 'Uses unsafe random function for boundary choosing' }
      ]
    },
    {
      package: 'esbuild',
      version: '<=0.24.2',
      critical: 0,
      high: 0,
      moderate: 1,
      low: 0,
      issues: [
        { severity: 'moderate', title: 'Development server can receive any requests and read response' }
      ]
    },
    {
      package: 'cookie',
      version: '<0.7.0',
      critical: 0,
      high: 0,
      moderate: 0,
      low: 1,
      issues: [
        { severity: 'low', title: 'Accepts cookie name, path, and domain with out of bounds characters' }
      ]
    }
  ];

  const severityData = [
    { name: 'Critical', value: 1, color: '#dc2626' },
    { name: 'High', value: 3, color: '#ea580c' },
    { name: 'Moderate', value: 16, color: '#eab308' },
    { name: 'Low', value: 3, color: '#3b82f6' }
  ];

  const topPackages = useMemo(() => {
    return vulnerabilities
      .map(v => ({
        name: v.package,
        vulnerabilities: v.critical + v.high + v.moderate + v.low
      }))
      .sort((a, b) => b.vulnerabilities - a.vulnerabilities)
      .slice(0, 8);
  }, []);

  const getSeverityColor = (severity: any) => {
    switch (severity) {
      case 'critical': return '#dc2626';
      case 'high': return '#ea580c';
      case 'moderate': return '#eab308';
      case 'low': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <h1 className="text-4xl font-bold text-white">Bun Audit Report</h1>
            </div>
            <p className="text-slate-400">Vulnerability Analysis & Security Assessment</p>

          </div>
          <button
            onClick={() => redirect('/visual-docs')}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
          >
            Back to docs
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-red-950 to-red-900 rounded-lg p-6 border border-red-700">
            <div className="text-red-200 text-sm font-semibold mb-2">CRITICAL</div>
            <div className="text-4xl font-bold text-red-400">1</div>
          </div>
          <div className="bg-gradient-to-br from-orange-950 to-orange-900 rounded-lg p-6 border border-orange-700">
            <div className="text-orange-200 text-sm font-semibold mb-2">HIGH</div>
            <div className="text-4xl font-bold text-orange-400">3</div>
          </div>
          <div className="bg-gradient-to-br from-amber-950 to-amber-900 rounded-lg p-6 border border-amber-700">
            <div className="text-amber-200 text-sm font-semibold mb-2">MODERATE</div>
            <div className="text-4xl font-bold text-amber-400">16</div>
          </div>
          <div className="bg-gradient-to-br from-blue-950 to-blue-900 rounded-lg p-6 border border-blue-700">
            <div className="text-blue-200 text-sm font-semibold mb-2">LOW</div>
            <div className="text-4xl font-bold text-blue-400">3</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Severity Distribution */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-white mb-4">Vulnerability Severity Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Top Packages */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-white mb-4">Most Vulnerable Packages</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topPackages}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="name" stroke="#94a3b8" angle={-45} textAnchor="end" height={100} />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Bar dataKey="vulnerabilities" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vulnerabilities Table */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 overflow-x-auto">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Bug className="w-5 h-5" />
            Vulnerable Packages Details
          </h2>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-600">
                <th className="text-left py-3 px-4 text-slate-300 font-semibold">Package</th>
                <th className="text-center py-3 px-4 text-slate-300 font-semibold">Version</th>
                <th className="text-center py-3 px-4 text-red-400 font-semibold">Critical</th>
                <th className="text-center py-3 px-4 text-orange-400 font-semibold">High</th>
                <th className="text-center py-3 px-4 text-amber-400 font-semibold">Moderate</th>
                <th className="text-center py-3 px-4 text-blue-400 font-semibold">Low</th>
                <th className="text-center py-3 px-4 text-slate-300 font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {vulnerabilities.map((vuln, idx) => (
                <tr key={idx} className="border-b border-slate-700 hover:bg-slate-700/30 transition">
                  <td className="py-3 px-4 text-white font-medium">{vuln.package}</td>
                  <td className="py-3 px-4 text-slate-400 text-center text-sm">{vuln.version}</td>
                  <td className="py-3 px-4 text-center">
                    {vuln.critical > 0 && <span className="bg-red-900/50 text-red-300 px-2 py-1 rounded text-sm font-semibold">{vuln.critical}</span>}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {vuln.high > 0 && <span className="bg-orange-900/50 text-orange-300 px-2 py-1 rounded text-sm font-semibold">{vuln.high}</span>}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {vuln.moderate > 0 && <span className="bg-amber-900/50 text-amber-300 px-2 py-1 rounded text-sm font-semibold">{vuln.moderate}</span>}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {vuln.low > 0 && <span className="bg-blue-900/50 text-blue-300 px-2 py-1 rounded text-sm font-semibold">{vuln.low}</span>}
                  </td>
                  <td className="py-3 px-4 text-center text-white font-bold">{vuln.critical + vuln.high + vuln.moderate + vuln.low}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recommended Actions */}
        <div className="mt-8 bg-gradient-to-r from-blue-950 to-blue-900 rounded-lg p-6 border border-blue-700">
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Recommended Actions
          </h3>
          <ul className="space-y-2 text-slate-300">
            <li>🔴 <strong>Priority:</strong> Update <code className="text-red-300">form-data</code> immediately - Critical vulnerability in random function</li>
            <li>🟠 <strong>High Priority:</strong> Update <code className="text-orange-300">tar</code> and <code className="text-orange-300">semver</code> - High severity vulnerabilities</li>
            <li>🟡 <strong>Medium Priority:</strong> Update <code className="text-amber-300">vite</code> from 5.2.0+ to latest 5.2.14+ - Multiple server.fs.deny bypasses</li>
            <li>💡 <strong>Tip:</strong> Run <code className="bg-slate-700 text-blue-300 px-2 py-1 rounded">bun update</code> to update to latest compatible versions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}