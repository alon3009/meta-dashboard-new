'use client';

import React, { useState } from 'react';
import {
  Settings,
  Save,
  Upload,
  Trash2,
  Link as LinkIcon,
  Unlink,
  CreditCard,
  Bell,
  Key,
  Users,
  Check,
} from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Button } from '@/components/ui';

export default function SettingsPage() {
  const [email, setEmail] = useState('sarah@metaads.ai');
  const [displayName, setDisplayName] = useState('Sarah Johnson');
  const [timeZone, setTimeZone] = useState('EST');
  const [metaConnected, setMetaConnected] = useState(true);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    alerts: true,
    weekly: false,
  });

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage account, billing, and integrations"
      />

      {/* Profile Settings */}
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Profile Settings</h3>
            <Settings className="w-5 h-5 text-green-400" />
          </div>

          {/* Avatar Upload */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-xl font-bold text-black">
              SJ
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-sm font-medium text-white">Profile Picture</p>
              <Button variant="secondary" size="sm">
                <Upload className="w-4 h-4" />
                Upload Photo
              </Button>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-green-500/50 transition-colors"
            />
          </div>

          {/* Display Name */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Display Name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2.5 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-green-500/50 transition-colors"
            />
          </div>

          {/* Time Zone */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Time Zone
            </label>
            <select
              value={timeZone}
              onChange={(e) => setTimeZone(e.target.value)}
              className="w-full px-4 py-2.5 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-green-500/50 transition-colors"
            >
              <option>EST</option>
              <option>CST</option>
              <option>MST</option>
              <option>PST</option>
              <option>UTC</option>
            </select>
          </div>

          <div className="pt-4 border-t border-zinc-700/50 flex justify-end">
            <Button variant="primary" size="md">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </div>
        </div>
      </Card>

      {/* Meta Account Connection */}
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Meta Account Connection</h3>
            <LinkIcon className="w-5 h-5 text-green-400" />
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="font-medium text-white">Connected</p>
                <p className="text-xs text-green-300">
                  Ad Account: 123456789 (Meta Ads Manager)
                </p>
              </div>
            </div>
            <Button variant="danger" size="sm">
              <Unlink className="w-4 h-4" />
              Disconnect
            </Button>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-zinc-400">Connected Permissions:</p>
            <ul className="space-y-2 text-sm">
              {[
                'Read campaign data',
                'Access ad account insights',
                'Manage campaign budgets',
                'View conversion tracking',
              ].map((perm, idx) => (
                <li key={idx} className="flex items-center gap-2 text-zinc-300">
                  <Check className="w-4 h-4 text-green-400" />
                  {perm}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Billing & Subscription */}
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Billing & Subscription</h3>
            <CreditCard className="w-5 h-5 text-green-400" />
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-semibold text-white">Pro Plan</p>
                <p className="text-sm text-green-300">$49/month</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-xs font-semibold text-green-300">
                Active
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-3">
              Renews on November 15, 2024
            </p>
            <Button variant="secondary" size="sm">
              Manage Billing
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
              <p className="text-xs text-zinc-400 mb-1">Campaigns</p>
              <p className="text-xl font-bold text-white">Unlimited</p>
            </div>
            <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
              <p className="text-xs text-zinc-400 mb-1">Users</p>
              <p className="text-xl font-bold text-white">5 included</p>
            </div>
            <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
              <p className="text-xs text-zinc-400 mb-1">API Calls</p>
              <p className="text-xl font-bold text-white">50k/month</p>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-700/50">
            <p className="text-sm font-medium text-white mb-3">Upgrade to Enterprise</p>
            <p className="text-xs text-zinc-400 mb-3">
              Get unlimited campaigns, API calls, and priority support
            </p>
            <Button variant="primary" size="md">
              View Plans
            </Button>
          </div>
        </div>
      </Card>

      {/* Notification Preferences */}
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Notification Preferences</h3>
            <Bell className="w-5 h-5 text-green-400" />
          </div>

          <div className="space-y-4">
            {[
              { key: 'email', label: 'Email Notifications', desc: 'Daily summaries and alerts' },
              { key: 'push', label: 'Push Notifications', desc: 'Critical alerts on your device' },
              { key: 'alerts', label: 'Campaign Alerts', desc: 'Performance drops and anomalies' },
              { key: 'weekly', label: 'Weekly Report', desc: 'Comprehensive performance review' },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between p-3 bg-zinc-800/30 rounded-lg border border-zinc-700/50 hover:border-zinc-600 transition-colors"
              >
                <div>
                  <p className="font-medium text-white">{item.label}</p>
                  <p className="text-xs text-zinc-400">{item.desc}</p>
                </div>
                <button
                  onClick={() =>
                    setNotifications((prev) => ({
                      ...prev,
                      [item.key]: !prev[item.key as keyof typeof prev],
                    }))
                  }
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    notifications[item.key as keyof typeof notifications]
                      ? 'bg-green-500/30 border border-green-500/50'
                      : 'bg-zinc-700 border border-zinc-600'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      notifications[item.key as keyof typeof notifications]
                        ? 'right-1'
                        : 'left-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* API Integration */}
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-250">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">API Integration</h3>
            <Key className="w-5 h-5 text-green-400" />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              API Key
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                value="sk_live_51234567890abcdefghijk"
                readOnly
                className="flex-1 px-4 py-2.5 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white focus:outline-none"
              />
              <Button variant="secondary" size="md">
                Copy
              </Button>
            </div>
            <p className="text-xs text-zinc-500 mt-2">
              Keep this secret. Regenerate if compromised.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Webhook URL
            </label>
            <input
              type="text"
              placeholder="https://yourapp.com/webhooks/meta"
              className="w-full px-4 py-2.5 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-green-500/50 transition-colors"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-white mb-2">Webhook Events</p>
            <div className="space-y-2">
              {['campaign.updated', 'alert.triggered', 'report.generated'].map(
                (event) => (
                  <label
                    key={event}
                    className="flex items-center gap-2 p-2 rounded hover:bg-zinc-800/30 cursor-pointer"
                  >
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-sm text-zinc-300">{event}</span>
                  </label>
                )
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-700/50 flex justify-end">
            <Button variant="primary" size="md">
              Save API Settings
            </Button>
          </div>
        </div>
      </Card>

      {/* Team Management */}
      <Card>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Team Members</h3>
            <Users className="w-5 h-5 text-green-400" />
          </div>

          <div className="space-y-3">
            {[
              { name: 'Sarah Johnson', email: 'sarah@metaads.ai', role: 'Owner' },
              { name: 'Marcus Reid', email: 'marcus@metaads.ai', role: 'Admin' },
              { name: 'Jessica Lee', email: 'jessica@metaads.ai', role: 'Editor' },
              { name: 'David Chen', email: 'david@metaads.ai', role: 'Viewer' },
            ].map((member) => (
              <div
                key={member.email}
                className="flex items-center justify-between p-3 bg-zinc-800/30 rounded-lg border border-zinc-700/50 hover:border-zinc-600 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-xs font-bold text-white">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-white">{member.name}</p>
                    <p className="text-xs text-zinc-400">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select className="px-3 py-1.5 bg-zinc-800/50 border border-zinc-700 rounded text-xs text-white focus:outline-none focus:border-green-500/50">
                    <option>{member.role}</option>
                    <option>Admin</option>
                    <option>Editor</option>
                    <option>Viewer</option>
                  </select>
                  {member.role !== 'Owner' && (
                    <Button variant="danger" size="sm">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-700/50">
            <Button variant="primary" size="md">
              Invite Team Member
            </Button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-500/30">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-red-400">Danger Zone</h3>
          <p className="text-sm text-zinc-400">
            Irreversible actions that will permanently affect your account
          </p>
          <Button variant="danger" size="md">
            <Trash2 className="w-4 h-4" />
            Delete Account
          </Button>
        </div>
      </Card>
    </>
  );
}
