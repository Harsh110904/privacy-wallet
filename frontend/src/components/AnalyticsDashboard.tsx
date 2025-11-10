import { ChartBarIcon, ArrowTrendingUpIcon, ShieldCheckIcon, ClockIcon } from '@heroicons/react/24/outline';

interface AnalyticsProps {
  totalCredentials: number;
  totalVerifications: number;
  successRate: number;
  avgResponseTime: string;
}

export default function AnalyticsDashboard({ 
  totalCredentials, 
  totalVerifications, 
  successRate, 
  avgResponseTime 
}: AnalyticsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Analytics Overview</h3>
        <ChartBarIcon className="w-6 h-6 text-gray-400" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheckIcon className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-blue-600 font-medium">Credentials</span>
          </div>
          <p className="text-3xl font-bold text-blue-900">{totalCredentials}</p>
          <p className="text-xs text-blue-600 mt-1">Total stored</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <ArrowTrendingUpIcon className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-purple-600 font-medium">Verifications</span>
          </div>
          <p className="text-3xl font-bold text-purple-900">{totalVerifications}</p>
          <p className="text-xs text-purple-600 mt-1">Completed</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <ChartBarIcon className="w-5 h-5 text-green-600" />
            <span className="text-sm text-green-600 font-medium">Success Rate</span>
          </div>
          <p className="text-3xl font-bold text-green-900">{successRate}%</p>
          <p className="text-xs text-green-600 mt-1">Verification success</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <ClockIcon className="w-5 h-5 text-orange-600" />
            <span className="text-sm text-orange-600 font-medium">Avg Time</span>
          </div>
          <p className="text-3xl font-bold text-orange-900">{avgResponseTime}</p>
          <p className="text-xs text-orange-600 mt-1">Response time</p>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 mb-4">Verification Trend</h4>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>This Week</span>
              <span>85%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Last Week</span>
              <span>72%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full" style={{ width: '72%' }}></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Last Month</span>
              <span>68%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-300 to-purple-300 h-2 rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
