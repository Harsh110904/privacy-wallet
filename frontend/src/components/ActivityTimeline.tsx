import { ClockIcon, CheckCircleIcon, XCircleIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

interface Activity {
  id: string;
  type: 'credential_added' | 'proof_submitted' | 'request_received' | 'verification_complete';
  title: string;
  description: string;
  timestamp: Date;
  status: 'success' | 'pending' | 'failed';
}

export default function ActivityTimeline({ activities }: { activities: Activity[] }) {
  const getIcon = (type: string, status: string) => {
    if (status === 'success') return <CheckCircleIcon className="w-6 h-6 text-green-500" />;
    if (status === 'failed') return <XCircleIcon className="w-6 h-6 text-red-500" />;
    if (type === 'credential_added') return <DocumentTextIcon className="w-6 h-6 text-blue-500" />;
    return <ClockIcon className="w-6 h-6 text-yellow-500" />;
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
      
      {activities.length === 0 ? (
        <div className="text-center py-8">
          <ClockIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No activity yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={activity.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0">
                  {getIcon(activity.type, activity.status)}
                </div>
                {index < activities.length - 1 && (
                  <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                )}
              </div>
              
              <div className="flex-1 pb-4">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <span className="text-xs text-gray-500">{getTimeAgo(activity.timestamp)}</span>
                </div>
                <p className="text-sm text-gray-600">{activity.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
