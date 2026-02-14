import { useState } from 'react';
import { 
  LayoutDashboard, Shield, Bot, Settings, Bell, Search,
  Activity, BarChart3, AlertTriangle, CheckCircle,
  ChevronRight, Menu, X, LogOut, User, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: Shield, label: 'Security', active: false },
  { icon: Bot, label: 'AI Agents', active: false },
  { icon: Activity, label: 'Monitoring', active: false },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

const stats = [
  { label: 'Active Agents', value: '12', change: '+2', icon: Bot, color: 'text-violet-400' },
  { label: 'Threats Blocked', value: '2.4K', change: '+12%', icon: Shield, color: 'text-emerald-400' },
  { label: 'Uptime', value: '99.99%', change: '0.00%', icon: Activity, color: 'text-cyan-400' },
  { label: 'API Calls', value: '1.2M', change: '+24%', icon: Activity, color: 'text-amber-400' },
];

const recentAlerts = [
  { type: 'warning', message: 'Unusual API access pattern detected', time: '2m ago', icon: AlertTriangle },
  { type: 'success', message: 'Security scan completed', time: '15m ago', icon: CheckCircle },
  { type: 'info', message: 'New agent deployed successfully', time: '1h ago', icon: Bot },
];

const upcomingFeatures = [
  { title: 'Advanced Threat Detection', description: 'ML-powered anomaly detection', eta: 'Q2 2025' },
  { title: 'Multi-Cloud Support', description: 'AWS, GCP, and Azure integration', eta: 'Q2 2025' },
  { title: 'Custom Playbooks', description: 'Build your own response workflows', eta: 'Q3 2025' },
  { title: 'Team Collaboration', description: 'Shared dashboards and alerts', eta: 'Q3 2025' },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-8">
      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 lg:mb-8 animate-fade-in">
            <div>
              <h1 className="font-heading font-bold text-2xl lg:text-3xl text-slate-100 mb-1">
                Dashboard
              </h1>
              <p className="text-slate-400 text-sm">
                Welcome back! Here's what's happening with your systems.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="glass-card rounded-xl px-3 py-2 flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-slate-200 text-sm placeholder:text-slate-500 outline-none w-32 lg:w-48"
                />
              </div>
              <button className="glass-card rounded-xl w-10 h-10 flex items-center justify-center hover:bg-white/5 transition-colors relative">
                <Bell className="w-4 h-4 text-slate-400" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-violet-500" />
              </button>
              <button className="glass-card rounded-xl w-10 h-10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <User className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="flex gap-6 lg:gap-8">
            {/* Sidebar - Desktop */}
            <div className="hidden lg:block w-64 flex-shrink-0 animate-slide-in-left">
              <div className="glass-card rounded-2xl p-4 sticky top-28">
                <nav className="space-y-1">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setActiveTab(item.label)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        activeTab === item.label
                          ? 'bg-violet-500/10 text-violet-400'
                          : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  ))}
                </nav>
                <div className="border-t border-white/5 mt-4 pt-4">
                  <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200 transition-colors">
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Sidebar Toggle */}
            <div className="lg:hidden fixed bottom-4 right-4 z-50">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="glass-card rounded-full w-12 h-12 flex items-center justify-center bg-violet-600"
              >
                {sidebarOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6 lg:mb-8 animate-fade-in animation-delay-200">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="glass-card rounded-2xl p-4 lg:p-5 animate-fade-in"
                    style={{ animationDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-white/5 flex items-center justify-center">
                        <stat.icon className={`w-4 h-4 lg:w-5 lg:h-5 ${stat.color}`} />
                      </div>
                      <span className={`text-xs font-medium ${stat.change.startsWith('+') ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {stat.change}
                      </span>
                    </div>
                    <div className="text-slate-100 font-mono text-xl lg:text-2xl font-semibold mb-0.5">
                      {stat.value}
                    </div>
                    <div className="text-slate-500 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Main Grid */}
              <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
                {/* Activity Chart */}
                <div className="lg:col-span-2 glass-card rounded-2xl p-4 lg:p-6 animate-fade-in animation-delay-400">
                  <div className="flex items-center justify-between mb-4 lg:mb-6">
                    <h3 className="font-heading font-semibold text-slate-100">Activity Overview</h3>
                    <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-slate-400 text-sm outline-none">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                    </select>
                  </div>
                  <div className="h-48 lg:h-64 flex items-end gap-1 lg:gap-2">
                    {[35, 55, 40, 70, 45, 80, 60, 75, 50, 85, 65, 90, 55, 75, 45, 80, 60, 70, 50, 85, 65, 75, 55, 80].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-violet-500/30 rounded-t-sm hover:bg-violet-500/50 transition-colors"
                        style={{ height: `${height}%`, minHeight: '4px' }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-3 text-slate-500 text-xs">
                    <span>00:00</span>
                    <span>06:00</span>
                    <span>12:00</span>
                    <span>18:00</span>
                    <span>23:59</span>
                  </div>
                </div>

                {/* Recent Alerts */}
                <div className="glass-card rounded-2xl p-4 lg:p-6 animate-fade-in animation-delay-500">
                  <h3 className="font-heading font-semibold text-slate-100 mb-4">Recent Alerts</h3>
                  <div className="space-y-3">
                    {recentAlerts.map((alert, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] transition-colors cursor-pointer"
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          alert.type === 'warning' ? 'bg-amber-500/10' :
                          alert.type === 'success' ? 'bg-emerald-500/10' :
                          'bg-violet-500/10'
                        }`}>
                          <alert.icon className={`w-4 h-4 ${
                            alert.type === 'warning' ? 'text-amber-400' :
                            alert.type === 'success' ? 'text-emerald-400' :
                            'text-violet-400'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-slate-200 text-sm truncate">{alert.message}</p>
                          <p className="text-slate-500 text-xs">{alert.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 text-violet-400 hover:text-violet-300 text-sm font-medium">
                    View all alerts
                  </button>
                </div>

                {/* System Health */}
                <div className="glass-card rounded-2xl p-4 lg:p-6 animate-fade-in animation-delay-600">
                  <h3 className="font-heading font-semibold text-slate-100 mb-4">System Health</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'API Gateway', status: 'Operational', health: 98 },
                      { label: 'Agent Pool', status: 'Healthy', health: 95 },
                      { label: 'Database', status: 'Operational', health: 99 },
                      { label: 'ML Pipeline', status: 'Training', health: 87 },
                    ].map((system) => (
                      <div key={system.label}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-slate-300 text-sm">{system.label}</span>
                          <span className="text-slate-400 text-xs">{system.status}</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              system.health > 90 ? 'bg-emerald-500' :
                              system.health > 70 ? 'bg-amber-500' :
                              'bg-rose-500'
                            }`}
                            style={{ width: `${system.health}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coming Soon */}
                <div className="lg:col-span-2 glass-card rounded-2xl p-4 lg:p-6 animate-fade-in animation-delay-700">
                  <div className="flex items-center justify-between mb-4 lg:mb-6">
                    <h3 className="font-heading font-semibold text-slate-100">Coming Soon</h3>
                    <span className="text-violet-400 text-xs font-medium px-2 py-1 rounded-full bg-violet-500/10">
                      Beta Access
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 lg:gap-4">
                    {upcomingFeatures.map((feature) => (
                      <div
                        key={feature.title}
                        className="p-3 lg:p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] transition-colors group cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-slate-200 text-sm font-medium group-hover:text-violet-400 transition-colors">
                            {feature.title}
                          </h4>
                          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                        </div>
                        <p className="text-slate-500 text-xs mb-2">{feature.description}</p>
                        <span className="text-violet-400/70 text-xs">{feature.eta}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Locked Feature Banner */}
              <div className="mt-6 glass-card rounded-2xl p-6 lg:p-8 text-center animate-fade-in animation-delay-800">
                <div className="w-12 h-12 mx-auto rounded-xl bg-violet-500/10 flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-violet-400" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-slate-100 mb-2">
                  Full Dashboard Coming Soon
                </h3>
                <p className="text-slate-400 text-sm max-w-md mx-auto mb-4">
                  We're building a comprehensive dashboard with real-time monitoring, 
                  advanced analytics, and team collaboration features.
                </p>
                <Button
                  className="bg-violet-600 hover:bg-violet-500 text-white border-0 px-6"
                >
                  Join Waitlist
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
