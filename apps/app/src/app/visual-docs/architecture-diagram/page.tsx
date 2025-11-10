"use client";
/*
Redesigned Interactive Architecture Diagram for Next.js Monorepo
- More intuitive layout: layered architecture view with color-coded zones
- Cleaner UI: cards, connectors, hover highlights, sidebar info
- Enhanced visuals: icons per type, responsive grid layout
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Server, Cloud, Globe, Package, Cpu, Lock, Mail, Key, Zap } from 'lucide-react';
import { redirect } from 'next/navigation';

const layers = [
  {
    title: 'Frontend Applications',
    color: 'bg-blue-50',
    items: [
      { id: 'customer', name: 'Customer App', desc: 'Next.js app for customers (SSR + routing)', icon: <Globe size={18} /> },
      { id: 'admin', name: 'Admin Portal', desc: 'Next.js admin panel (basic features)', icon: <Lock size={18} /> },
    ],
  },
  {
    title: 'Backend & API Layer',
    color: 'bg-indigo-50',
    items: [
      { id: 'api', name: 'API Server', desc: 'Handles requests, business logic, integrates DB & AI', icon: <Server size={18} /> },
      { id: 'auth', name: 'better-auth', desc: 'Google/GitHub 2FA login & session handling', icon: <Key size={18} /> },
      { id: 'axios', name: 'Axios', desc: 'HTTP client with interceptors for API calls', icon: <Zap size={18} /> },
    ],
  },
  {
    title: 'Data & Storage Layer',
    color: 'bg-green-50',
    items: [
      { id: 'db', name: 'PostgreSQL + Prisma', desc: 'ORM + schema migrations', icon: <Database size={18} /> },
      { id: 's3', name: 'S3 Bucket', desc: 'File storage for attachments', icon: <Cloud size={18} /> },
      { id: 'redis', name: 'Upstash (Redis)', desc: 'Session, queue, and workflow caching', icon: <Cpu size={18} /> },
    ],
  },
  {
    title: 'External & AI Services',
    color: 'bg-yellow-50',
    items: [
      { id: 'openai', name: 'OpenAI', desc: 'AI chat, policy generation, summarization', icon: <Package size={18} /> },
      { id: 'trigger', name: 'Trigger.dev', desc: 'AI workflows & background jobs', icon: <Server size={18} /> },
      { id: 'resend', name: 'Resend', desc: 'Transactional emails', icon: <Mail size={18} /> },
    ],
  },
  {
    title: 'Tooling & DevOps',
    color: 'bg-gray-50',
    items: [
      { id: 'bun', name: 'Bun', desc: 'Package manager & runtime', icon: <Package size={18} /> },
      { id: 'turbo', name: 'Turborepo', desc: 'Monorepo build orchestration', icon: <Zap size={18} /> },
    ],
  },
];

export default function ArchitectureDiagram() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className='flex justify-between mb-8'>

      <h1 className="text-2xl font-bold text-slate-800 mb-6">System Architecture Overview</h1>
      <button
        onClick={() => redirect('/visual-docs')}
        className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
      >
        Back to docs
      </button>
      </div>

      <div className="flex gap-6">
        {/* Main Diagram */}
        <div className="flex-1 space-y-6">
          {layers.map((layer, i) => (
            <div key={i} className={`rounded-2xl p-4 border border-slate-200 ${layer.color}`}>
              <h2 className="text-sm font-semibold text-slate-600 uppercase mb-3">{layer.title}</h2>
              <div className="flex flex-wrap gap-3">
                {layer.items.map((item) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.05 }}
                    className={`flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-xl shadow-sm cursor-pointer hover:shadow-md w-64`}
                    onClick={() => setSelected(item)}
                  >
                    <div className="text-slate-500 mt-0.5">{item.icon}</div>
                    <div>
                      <div className="font-medium text-slate-800">{item.name}</div>
                      <div className="text-xs text-slate-600">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Info */}
        <div className="w-80 bg-white rounded-2xl shadow p-5 border border-slate-200 sticky top-6 h-fit">
          <h3 className="font-semibold text-slate-800">Details</h3>
          {selected ? (
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="text-slate-500">{selected.icon}</div>
                <div className="font-medium text-slate-900">{selected.name}</div>
              </div>
              <p className="text-sm text-slate-700">{selected.desc}</p>
              <button
                className="mt-3 text-xs px-3 py-1 bg-slate-100 rounded hover:bg-slate-200"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          ) : (
            <p className="text-sm text-slate-500 mt-3">Click a component to see details</p>
          )}

          <hr className="my-4" />

          <div>
            <h4 className="text-xs uppercase text-slate-500 font-semibold">Environment Files</h4>
            <ul className="text-xs text-slate-600 list-disc ml-4 mt-2 space-y-1">
              <li>.env.customer — Customer app</li>
              <li>.env.admin — Admin app</li>
              <li>.env.db — Prisma / Postgres</li>
              <li>.env.s3 — S3 storage</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 bg-white rounded-2xl shadow border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Architecture Gaps & Recommendations</h2>
        <ul className="text-sm text-slate-700 space-y-2 list-disc ml-5">
          <li>Unify environment handling (single .env.template + validation)</li>
          <li>Add observability: logging, metrics, tracing</li>
          <li>Define role-based access control (RBAC) for admin</li>
          <li>Secure secret storage (vault or AWS Secrets Manager)</li>
          <li>Implement Prisma migrations & backup strategy</li>
          <li>Introduce rate-limiting & retry mechanisms</li>
          <li>Add dependency vulnerability scanning (Snyk, Dependabot)</li>
          <li>Harden S3 with presigned URLs & malware scanning</li>
          <li>Define TTLs & eviction for Redis caches</li>
          <li>Standardize CI/CD pipeline with clear deploy steps</li>
        </ul>
      </div>
    </div>
  );
}
