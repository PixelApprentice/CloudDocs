import { Edit2, MessageSquare, Share2, Plus, Clock, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { activityService, type Activity } from '../../services/activityService';
import ActivityLogModal from '../shared/ActivityLogModal';

const getIcon = (action: string) => {
    switch (action) {
        case 'edited': return Edit2;
        case 'commented on': return MessageSquare;
        case 'shared': return Share2;
        case 'created': return Plus;
        default: return Clock;
    }
};

const getColor = (action: string) => {
    switch (action) {
        case 'edited': return 'bg-blue-100 text-blue-600';
        case 'commented on': return 'bg-yellow-100 text-yellow-600';
        case 'shared': return 'bg-indigo-100 text-indigo-600';
        case 'created': return 'bg-green-100 text-green-600';
        default: return 'bg-gray-100 text-gray-600';
    }
};

export default function ActivitySidebar() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const data = await activityService.getRecentActivities();
                setActivities(data);
            } catch (error) {
                console.error('Failed to load activities', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchActivities();
    }, []);

    if (isLoading) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full flex items-center justify-center">
                <div className="text-gray-400 text-sm">Loading activity...</div>
            </div>
        );
    }

    return (
        <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full overflow-y-auto flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
                        title="View all activity"
                    >
                        View All
                        <ExternalLink className="h-3 w-3 ml-1" />
                    </button>
                </div>
                <div className="flow-root flex-1">
                    <ul className="-mb-8">
                        {activities.map((activity, activityIdx) => {
                            const Icon = getIcon(activity.action);
                            const colorClass = getColor(activity.action);

                            return (
                                <li key={activity.id}>
                                    <div className="relative pb-8">
                                        {activityIdx !== activities.length - 1 ? (
                                            <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                                        ) : null}
                                        <div className="relative flex space-x-3">
                                            <div>
                                                <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${colorClass}`}>
                                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                                </span>
                                            </div>
                                            <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                                <div>
                                                    <p className="text-sm text-gray-500 cursor-pointer hover:text-primary-600 transition-colors" onClick={() => toast.info(`Viewing activity for "${activity.targetTitle}"`)}>
                                                        <span className="font-medium text-gray-900">{activity.userName}</span> {activity.action} <span className="font-medium text-gray-900">{activity.targetTitle}</span>
                                                    </p>
                                                    {activity.content && (
                                                        <p className="text-xs text-gray-500 mt-1">{activity.content}</p>
                                                    )}
                                                </div>
                                                <div className="text-right text-xs whitespace-nowrap text-gray-500">
                                                    <time>{activity.timeAgo}</time>
                                                    <img src={activity.userAvatar} className="h-5 w-5 rounded-full mt-1 ml-auto" alt="" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>

            <ActivityLogModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
