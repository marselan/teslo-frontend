
import { Eye, BarChart3 } from "lucide-react"
import ActivityFeed from "../components/ActivityFeed"
import QuickActions from "../components/QuickActions"
import StatCard from "../components/StatCard"
import Chart from "../components/Chart"
import { chartDataMock, performanceDataMock, statsMock } from "@/mocks/stats"
import { AdminTitle } from "../components/AdminTitle"


export const DashboardPage = () => {
    return (
        <div>
            <AdminTitle
                title="Dashboard"
                subtitle="Here you can see your business status"
            />


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statsMock.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 space-y-6">
                    <Chart title="Traffic Sources" data={chartDataMock} />
                    <Chart title="Performance Metrics" data={performanceDataMock} />
                </div>

                <div className="space-y-6">
                    <ActivityFeed />
                    <QuickActions />
                </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Top Pages</h3>
                        <Eye size={20} className="text-gray-400" />
                    </div>
                    <div className="space-y-3">
                        {[
                            { page: '/dashboard', views: 2847, change: '+12%' },
                            { page: '/products', views: 1923, change: '+8%' },
                            { page: '/analytics', views: 1456, change: '+15%' },
                            { page: '/settings', views: 987, change: '-3%' },
                        ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between py-2">
                                <div>
                                    <p className="font-medium text-gray-900">{item.page}</p>
                                    <p className="text-sm text-gray-600">{item.views.toLocaleString()} views</p>
                                </div>
                                <span className={`text-sm font-medium ${item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {item.change}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">System Status</h3>
                        <BarChart3 size={20} className="text-gray-400" />
                    </div>
                    <div className="space-y-4">
                        {[
                            { service: 'API Server', status: 'Online', uptime: '99.9%', color: 'bg-green-500' },
                            { service: 'Database', status: 'Online', uptime: '99.8%', color: 'bg-green-500' },
                            { service: 'Cache Server', status: 'Warning', uptime: '98.2%', color: 'bg-yellow-500' },
                            { service: 'CDN', status: 'Online', uptime: '99.9%', color: 'bg-green-500' },
                        ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                    <div>
                                        <p className="font-medium text-gray-900">{item.service}</p>
                                        <p className="text-sm text-gray-600">{item.status}</p>
                                    </div>
                                </div>
                                <span className="text-sm font-medium text-gray-900">{item.uptime}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
