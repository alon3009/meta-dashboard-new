import React from 'react';

interface Campaign {
  name: string;
  status: 'active' | 'paused';
  roas: string;
  spend: string;
  purchases: number;
}

const campaignsData: Campaign[] = [
  {
    name: 'Summer Collection Launch',
    status: 'active',
    roas: '4.8x',
    spend: '$2,540',
    purchases: 128,
  },
  {
    name: 'Retargeting Campaign',
    status: 'paused',
    roas: '3.2x',
    spend: '$1,240',
    purchases: 45,
  },
  {
    name: 'Black Friday Promo',
    status: 'active',
    roas: '5.2x',
    spend: '$3,890',
    purchases: 156,
  },
  {
    name: 'Email List Growth',
    status: 'active',
    roas: '2.8x',
    spend: '$890',
    purchases: 34,
  },
];

export function RecentCampaigns() {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-950/70 to-black/70 border border-zinc-800/60 p-5 lg:p-6 backdrop-blur-xl hover:border-zinc-700/80 transition-all duration-300">
      {/* Glow effect */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
      
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-transparent to-green-500/0 group-hover:from-green-500/5 group-hover:via-green-500/2 group-hover:to-green-500/5 transition-all duration-300" />
      
      <div className="relative z-10">
        <h3 className="text-lg lg:text-xl font-bold text-white mb-6">
          Recent Campaigns
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800/40">
                <th className="text-left py-3 px-4 text-xs lg:text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  Campaign Name
                </th>
                <th className="text-left py-3 px-4 text-xs lg:text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right py-3 px-4 text-xs lg:text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  ROAS
                </th>
                <th className="text-right py-3 px-4 text-xs lg:text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  Spend
                </th>
                <th className="text-right py-3 px-4 text-xs lg:text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  Purchases
                </th>
              </tr>
            </thead>
            <tbody>
              {campaignsData.map((campaign, idx) => (
                <tr
                  key={idx}
                  className="border-b border-zinc-800/30 hover:bg-green-500/5 transition-colors duration-200 text-xs lg:text-sm"
                >
                  <td className="py-4 px-4 font-medium text-white">
                    {campaign.name}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {campaign.status === 'active' ? (
                        <>
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                          <span className="text-green-400 font-medium">
                            Active
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 bg-zinc-600 rounded-full" />
                          <span className="text-zinc-400 font-medium">
                            Paused
                          </span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-white">
                    {campaign.roas}
                  </td>
                  <td className="py-4 px-4 text-right text-zinc-300">
                    {campaign.spend}
                  </td>
                  <td className="py-4 px-4 text-right font-medium text-green-400">
                    {campaign.purchases}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="w-full mt-6 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 font-medium text-sm hover:bg-green-500/20 hover:border-green-500/50 transition-all">
          View All Campaigns
        </button>
      </div>
    </div>
  );
}
