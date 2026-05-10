import React from 'react';
import { Eye, Edit2, Pause } from 'lucide-react';
import { StatusBadge } from '@/components/ui';

interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'failed';
  spend: string;
  roas: string;
  ctr: string;
  purchases: number;
  budget: string;
}

const campaignsData: Campaign[] = [
  {
    id: '1',
    name: 'Summer Collection Launch',
    status: 'active',
    spend: '$2,540.20',
    roas: '4.8x',
    ctr: '3.24%',
    purchases: 128,
    budget: '$5,000',
  },
  {
    id: '2',
    name: 'Retargeting - Cart Abandoners',
    status: 'active',
    spend: '$1,240.50',
    roas: '3.2x',
    ctr: '2.18%',
    purchases: 45,
    budget: '$2,000',
  },
  {
    id: '3',
    name: 'Black Friday Promo',
    status: 'active',
    spend: '$3,890.75',
    roas: '5.2x',
    ctr: '4.12%',
    purchases: 156,
    budget: '$4,000',
  },
  {
    id: '4',
    name: 'Email List Growth',
    status: 'paused',
    spend: '$890.00',
    roas: '2.8x',
    ctr: '1.95%',
    purchases: 34,
    budget: '$1,500',
  },
  {
    id: '5',
    name: 'Instagram Stories - New Users',
    status: 'active',
    spend: '$2,120.30',
    roas: '4.1x',
    ctr: '3.67%',
    purchases: 92,
    budget: '$3,500',
  },
  {
    id: '6',
    name: 'Video Ads - Demo',
    status: 'failed',
    spend: '$450.00',
    roas: '1.2x',
    ctr: '0.89%',
    purchases: 12,
    budget: '$1,000',
  },
];

export function CampaignTable() {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-950/70 to-black/70 border border-zinc-800/60 backdrop-blur-xl hover:border-zinc-700/80 transition-all duration-300 overflow-hidden">
      {/* Glow effect */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
      
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-transparent to-green-500/0 group-hover:from-green-500/5 group-hover:via-green-500/2 group-hover:to-green-500/5 transition-all duration-300" />
      
      <div className="relative z-10">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800/40">
                <th className="text-left py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Campaign Name
                </th>
                <th className="text-left py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Spend
                </th>
                <th className="text-right py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  ROAS
                </th>
                <th className="text-right py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  CTR
                </th>
                <th className="text-right py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Purchases
                </th>
                <th className="text-right py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Budget
                </th>
                <th className="text-center py-4 px-4 lg:px-6 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {campaignsData.map((campaign, idx) => (
                <tr
                  key={campaign.id}
                  className={`border-b border-zinc-800/30 hover:bg-green-500/5 transition-colors duration-200 ${
                    idx === campaignsData.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <td className="py-4 px-4 lg:px-6">
                    <p className="font-medium text-white text-sm lg:text-base truncate max-w-xs">
                      {campaign.name}
                    </p>
                  </td>
                  <td className="py-4 px-4 lg:px-6">
                    <StatusBadge status={campaign.status} />
                  </td>
                  <td className="py-4 px-4 lg:px-6 text-right font-medium text-white text-sm lg:text-base">
                    {campaign.spend}
                  </td>
                  <td className="py-4 px-4 lg:px-6 text-right">
                    <span className="inline-flex items-center gap-1 font-bold text-green-400 text-sm lg:text-base">
                      {campaign.roas}
                    </span>
                  </td>
                  <td className="py-4 px-4 lg:px-6 text-right text-zinc-300 text-sm lg:text-base">
                    {campaign.ctr}
                  </td>
                  <td className="py-4 px-4 lg:px-6 text-right font-medium text-white text-sm lg:text-base">
                    {campaign.purchases}
                  </td>
                  <td className="py-4 px-4 lg:px-6 text-right text-zinc-400 text-sm lg:text-base">
                    {campaign.budget}
                  </td>
                  <td className="py-4 px-4 lg:px-6 text-center">
                    <div className="flex items-center justify-center gap-1 lg:gap-2">
                      <button className="p-2 hover:bg-zinc-800/50 rounded-lg transition-all duration-200 group/btn">
                        <Eye className="w-4 h-4 text-zinc-400 group-hover/btn:text-green-400 transition-colors" />
                      </button>
                      <button className="p-2 hover:bg-zinc-800/50 rounded-lg transition-all duration-200 group/btn">
                        <Edit2 className="w-4 h-4 text-zinc-400 group-hover/btn:text-blue-400 transition-colors" />
                      </button>
                      <button className="p-2 hover:bg-zinc-800/50 rounded-lg transition-all duration-200 group/btn">
                        <Pause className="w-4 h-4 text-zinc-400 group-hover/btn:text-yellow-400 transition-colors" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-zinc-800/40 p-4 lg:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs lg:text-sm text-zinc-400">
            Showing <span className="font-semibold text-white">{campaignsData.length}</span> campaigns
          </p>
          <button className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 font-medium text-xs lg:text-sm hover:bg-green-500/15 hover:border-green-500/50 transition-all duration-200 whitespace-nowrap">
            View All
          </button>
        </div>
      </div>
    </div>
  );
}
