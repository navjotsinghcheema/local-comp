"use client";
import React, { useState } from 'react';
import { ArrowRight, Home, Lock, Mail, Settings, Layout, User, FileText, CheckSquare, Users, AlertTriangle, Package, Cloud, Sliders, CreditCard, Search, XCircle, Menu } from 'lucide-react';
import { redirect } from 'next/navigation';

export default function RouteDiagram() {
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [showLabels, setShowLabels] = useState(true);

  const routes = [
    { id: 'root', name: 'Root (/)', icon: Home, color: 'bg-blue-500', x: 400, y: 50 },
    { id: 'auth', name: 'Auth (/auth)', icon: Lock, color: 'bg-purple-500', x: 100, y: 200 },
    { id: 'invite', name: 'Invite (/invite/[id])', icon: Mail, color: 'bg-green-500', x: 250, y: 350 },
    { id: 'setup', name: 'Setup (/setup)', icon: Settings, color: 'bg-orange-500', x: 550, y: 200 },
    { id: 'setupId', name: 'SetupId (/setup/[setupId])', icon: Settings, color: 'bg-amber-500', x: 700, y: 350 },
    { id: 'upgrade', name: 'Upgrade (/upgrade/[orgId])', icon: CreditCard, color: 'bg-yellow-500', x: 900, y: 350 },
    { id: 'onboarding', name: 'Onboarding (/onboarding/[orgId])', icon: Layout, color: 'bg-pink-500', x: 700, y: 500 },
    { id: 'orgDash', name: 'Org Dashboard (/[orgId])', icon: Layout, color: 'bg-teal-500', x: 400, y: 650 },
    { id: 'frameworks', name: 'Frameworks (/[orgId]/frameworks)', icon: FileText, color: 'bg-cyan-500', x: 150, y: 800 },
    { id: 'policies', name: 'Policies (/[orgId]/policies)', icon: FileText, color: 'bg-cyan-500', x: 300, y: 800 },
    { id: 'tasks', name: 'Tasks (/[orgId]/tasks)', icon: CheckSquare, color: 'bg-cyan-500', x: 450, y: 800 },
    { id: 'people', name: 'People (/[orgId]/people)', icon: Users, color: 'bg-cyan-500', x: 600, y: 800 },
    { id: 'risks', name: 'Risks (/[orgId]/risks)', icon: AlertTriangle, color: 'bg-cyan-500', x: 150, y: 920 },
    { id: 'vendors', name: 'Vendors (/[orgId]/vendors)', icon: Package, color: 'bg-cyan-500', x: 300, y: 920 },
    { id: 'integrations', name: 'Integrations (/[orgId]/integrations)', icon: Cloud, color: 'bg-cyan-500', x: 450, y: 920 },
    { id: 'cloudTests', name: 'Cloud Tests (/[orgId]/cloud-tests)', icon: Cloud, color: 'bg-cyan-500', x: 600, y: 920 },
    { id: 'settings', name: 'Settings (/[orgId]/settings)', icon: Sliders, color: 'bg-cyan-500', x: 375, y: 1040 },
    { id: 'notFound', name: 'Not Found (/not-found)', icon: Search, color: 'bg-red-500', x: 100, y: 500 },
    { id: 'unauthorized', name: 'Unauthorized (/auth/unauthorized)', icon: XCircle, color: 'bg-red-500', x: 100, y: 650 },
    { id: 'noAccess', name: 'No Access (/no-access)', icon: XCircle, color: 'bg-red-500', x: 900, y: 650 },
    { id: 'go', name: 'Go (/go/[id])', icon: Menu, color: 'bg-gray-500', x: 900, y: 50 }
  ];

  const connections = [
    // Root connections
    { from: 'root', to: 'auth', label: 'No session', color: 'stroke-red-400' },
    { from: 'root', to: 'invite', label: 'No active org & invite exists', color: 'stroke-blue-400' },
    { from: 'root', to: 'setup', label: 'No active org/Create new org/Member not found', color: 'stroke-yellow-400' },
    { from: 'root', to: 'onboarding', label: 'Org exists, onboarding incomplete', color: 'stroke-purple-400' },
    { from: 'root', to: 'frameworks', label: 'Member found, org ready', color: 'stroke-green-400' },

    // Auth connections
    { from: 'auth', to: 'setup', label: 'Has orgId & inviteCode', color: 'stroke-blue-400' },
    { from: 'auth', to: 'root', label: 'Default redirect', color: 'stroke-gray-400' },

    // Invite connections
    { from: 'invite', to: 'auth', label: 'No session (with inviteCode)', color: 'stroke-red-400' },
    { from: 'invite', to: 'root', label: 'Invalid invite OR user accepts', color: 'stroke-green-400' },

    // Setup connections
    { from: 'setup', to: 'onboarding', label: 'Valid, onboarding incomplete', color: 'stroke-purple-400' },
    { from: 'setup', to: 'frameworks', label: 'Valid, onboarding complete', color: 'stroke-green-400' },
    { from: 'setup', to: 'auth', label: 'Invalid session/user', color: 'stroke-red-400' },

    // SetupId connections
    { from: 'setupId', to: 'auth', label: 'Invalid session/user', color: 'stroke-red-400' },
    { from: 'setupId', to: 'setup', label: 'Invalid/expired setup session', color: 'stroke-orange-400' },
    { from: 'setupId', to: 'invite', label: 'Invite code in URL', color: 'stroke-blue-400' },
    { from: 'setupId', to: 'upgrade', label: 'Form submitted, org created', color: 'stroke-green-400' },

    // Onboarding connections
    { from: 'onboarding', to: 'auth', label: 'Invalid session/user', color: 'stroke-red-400' },
    { from: 'onboarding', to: 'notFound', label: 'Org not found', color: 'stroke-red-400' },
    { from: 'onboarding', to: 'orgDash', label: 'Onboarding already complete', color: 'stroke-blue-400' },
    { from: 'onboarding', to: 'upgrade', label: 'No access', color: 'stroke-yellow-400' },
    { from: 'onboarding', to: 'orgDash', label: 'Success', color: 'stroke-green-400' },

    // Org Dashboard connections
    { from: 'orgDash', to: 'auth', label: 'Invalid session', color: 'stroke-red-400' },
    { from: 'orgDash', to: 'notFound', label: 'Invalid org', color: 'stroke-red-400' },
    { from: 'orgDash', to: 'unauthorized', label: 'Invalid member', color: 'stroke-red-400' },
    { from: 'orgDash', to: 'noAccess', label: 'Member is employee', color: 'stroke-red-400' },
    { from: 'orgDash', to: 'onboarding', label: 'No access/incomplete onboarding', color: 'stroke-purple-400' },
    { from: 'orgDash', to: 'frameworks', label: 'Success', color: 'stroke-green-400' },

    // Frameworks connections
    { from: 'frameworks', to: 'auth', label: 'Invalid session', color: 'stroke-red-400' },
    { from: 'frameworks', to: 'onboarding', label: 'Valid org, incomplete onboarding', color: 'stroke-purple-400' },
  ];

  // Shared navigation between org subroutes
  const orgSubroutes = ['frameworks', 'policies', 'tasks', 'people', 'risks', 'vendors', 'integrations', 'cloudTests', 'settings'];

  const getRouteById = (id) => routes.find(r => r.id === id);

  const getConnectionPath = (from, to) => {
    const fromRoute = getRouteById(from);
    const toRoute = getRouteById(to);

    if (!fromRoute || !toRoute) return '';

    const fromX = fromRoute.x + 70;
    const fromY = fromRoute.y + 25;
    const toX = toRoute.x;
    const toY = toRoute.y + 25;

    const dx = toX - fromX;
    const dy = toY - fromY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // For short distances, use straight line
    if (distance < 150) {
      return `M ${fromX} ${fromY} L ${toX} ${toY}`;
    }

    // For longer distances, use curved path
    const midX = (fromX + toX) / 2;
    const midY = (fromY + toY) / 2;

    return `M ${fromX} ${fromY} Q ${midX} ${fromY} ${midX} ${midY} T ${toX} ${toY}`;
  };

  return (
    <div className="w-full min-h-screen bg-gray-900 p-8 overflow-auto">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Complete Route Navigation Flow</h1>
          <p className="text-gray-400">Click on routes or connections to see details</p>
        </div>
        <div className='flex align-center gap-4'>
          <button
            onClick={() => redirect('/visual-docs')}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
          >
            Back to docs
          </button>
          <button
            onClick={() => setShowLabels(!showLabels)}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
          >
            {showLabels ? 'Hide' : 'Show'} Connection Labels
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-cyan-500">
        <h3 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
          <Menu className="w-5 h-5" />
          Shared Side Panel Navigation
        </h3>
        <p className="text-gray-300 text-sm">
          All cyan-colored routes have a side panel that allows navigation between: Frameworks, Policies, Tasks, People, Risks, Vendors, Integrations, Cloud Tests, and Settings
        </p>
      </div>

      <div className="relative bg-gray-800 rounded-lg p-8 mx-auto" style={{ width: '1050px', height: '1200px' }}>
        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#9ca3af" />
            </marker>
          </defs>

          {connections.map((conn, idx) => {
            const isSelected = selectedRoute === `conn-${idx}`;
            const path = getConnectionPath(conn.from, conn.to);
            if (!path) return null;

            return (
              <g key={idx}>
                <path
                  d={path}
                  className={`${conn.color} fill-none ${isSelected ? 'stroke-[3]' : 'stroke-[2]'} cursor-pointer transition-all`}
                  markerEnd="url(#arrowhead)"
                  opacity={isSelected ? 1 : 0.4}
                  onClick={() => setSelectedRoute(`conn-${idx}`)}
                />
              </g>
            );
          })}
        </svg>

        {routes.map((route) => {
          const Icon = route.icon;
          const isSelected = selectedRoute === route.id;
          return (
            <div
              key={route.id}
              className={`absolute transition-all cursor-pointer ${isSelected ? 'scale-110 z-50' : 'z-10'}`}
              style={{
                left: `${route.x}px`,
                top: `${route.y}px`
              }}
              onClick={() => setSelectedRoute(route.id)}
            >
              <div className={`${route.color} rounded-lg p-3 shadow-lg w-36 ${isSelected ? 'ring-4 ring-white' : ''}`}>
                <Icon className="w-5 h-5 text-white mb-1" />
                <div className="text-white font-semibold text-xs leading-tight">{route.name}</div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedRoute && (
        <div className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-xl font-bold text-white mb-4">Details</h2>
          {selectedRoute.startsWith('conn-') ? (
            <div>
              {(() => {
                const idx = parseInt(selectedRoute.split('-')[1]);
                const conn = connections[idx];
                const fromRoute = getRouteById(conn.from);
                const toRoute = getRouteById(conn.to);
                return (
                  <div className="space-y-2">
                    <p className="text-gray-300">
                      <span className="font-semibold text-white">{fromRoute.name}</span>
                      <ArrowRight className="inline mx-2 w-4 h-4" />
                      <span className="font-semibold text-white">{toRoute.name}</span>
                    </p>
                    <p className="text-gray-400 italic">"{conn.label}"</p>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div>
              {(() => {
                const route = getRouteById(selectedRoute);
                const outgoing = connections.filter(c => c.from === selectedRoute);
                const incoming = connections.filter(c => c.to === selectedRoute);
                const isOrgSubroute = orgSubroutes.includes(selectedRoute);

                return (
                  <div className="space-y-4">
                    <p className="text-white font-semibold text-lg">{route.name}</p>

                    {isOrgSubroute && (
                      <div className="bg-cyan-900 bg-opacity-30 border border-cyan-500 rounded p-3">
                        <p className="text-cyan-300 text-sm font-semibold mb-1">Shared Side Panel Available</p>
                        <p className="text-gray-300 text-sm">Can navigate to any other org subroute via side panel</p>
                      </div>
                    )}

                    {outgoing.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Navigates to:</p>
                        <ul className="space-y-1">
                          {outgoing.map((conn, idx) => (
                            <li key={idx} className="text-gray-300 text-sm">
                              • {getRouteById(conn.to).name} - <span className="text-gray-400 italic">{conn.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {incoming.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Accessed from:</p>
                        <ul className="space-y-1">
                          {incoming.map((conn, idx) => (
                            <li key={idx} className="text-gray-300 text-sm">
                              • {getRouteById(conn.from).name} - <span className="text-gray-400 italic">{conn.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedRoute === 'go' && (
                      <div className="bg-gray-700 rounded p-3">
                        <p className="text-yellow-300 text-sm">⚠️ Work in progress - no incoming routes found</p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}