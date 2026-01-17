import { X, Edit2, MessageSquare, Share2, Plus, Clock, Filter, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { activityService, type Activity } from '../../services/activityService';
import { toast } from 'sonner';
import clsx from 'clsx';

interface ActivityLogModalProps {
    isOpen: boolean;
    onClose: () => void;
    documentId?: string; // Optional: filter by specific document
}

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

export default function ActivityLogModal({
    isOpen,
    onClose,
    documentId
}: ActivityLogModalProps) {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [filterAction, setFilterAction] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (isOpen) {
            loadActivities();
        }
    }, [isOpen, documentId]);

    const loadActivities = async () => {
        setIsLoading(true);
        try {
            const data = await activityService.getRecentActivities();
            // Filter by documentId if provided
            const filtered = documentId
                ? data.filter(a => a.targetId === documentId)
                : data;
            setActivities(filtered);
        } catch (error) {
            toast.error('Failed to load activity log');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredActivities = activities.filter(activity => {
        const matchesAction = filterAction === 'all' || activity.action === filterAction;
        const matchesSearch = searchQuery === '' ||
            activity.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            activity.targetTitle.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesAction && matchesSearch;
    });

    const handleActivityClick = (activity: Activity) => {
        toast.info(`Viewing details for "${activity.targetTitle}"`);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center p-4">
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
                    onClick={onClose}
                />

                {/* Modal */}
                <div className="relative bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Activity Log</h2>
                            <p className="text-sm text-gray-500 mt-1">
                                {documentId ? 'Document activity' : 'All recent activity'}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Filters */}
                    <div className="p-4 border-b border-gray-200 bg-gray-50 space-y-3">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search activities..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            />
                        </div>

                        {/* Action Filters */}
                        <div className="flex items-center space-x-2 overflow-x-auto">
                            <Filter className="h-4 w-4 text-gray-500 flex-shrink-0" />
                            {['all', 'edited', 'commented on', 'shared', 'created'].map((action) => (
                                <button
                                    key={action}
                                    onClick={() => setFilterAction(action)}
                                    className={clsx(
                                        "px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-colors whitespace-nowrap",
                                        filterAction === action
                                            ? "bg-primary-100 text-primary-700"
                                            : "text-gray-600 hover:bg-gray-100"
                                    )}
                                >
                                    {action === 'all' ? 'All' : action}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {isLoading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="text-gray-400">Loading activities...</div>
                            </div>
                        ) : filteredActivities.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                                <Clock className="h-12 w-12 mb-4" />
                                <p>No activities found</p>
                            </div>
                        ) : (
                            <div className="flow-root">
                                <ul className="-mb-8">
                                    {filteredActivities.map((activity, activityIdx) => {
                                        const Icon = getIcon(activity.action);
                                        const colorClass = getColor(activity.action);

                                        return (
                                            <li key={activity.id}>
                                                <div className="relative pb-8">
                                                    {activityIdx !== filteredActivities.length - 1 ? (
                                                        <span
                                                            className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                                                            aria-hidden="true"
                                                        />
                                                    ) : null}
                                                    <div className="relative flex space-x-3">
                                                        <div>
                                                            <span
                                                                className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${colorClass}`}
                                                            >
                                                                <Icon className="h-4 w-4" aria-hidden="true" />
                                                            </span>
                                                        </div>
                                                        <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                                            <div className="flex-1">
                                                                <p
                                                                    className="text-sm text-gray-500 cursor-pointer hover:text-primary-600 transition-colors"
                                                                    onClick={() => handleActivityClick(activity)}
                                                                >
                                                                    <span className="font-medium text-gray-900">
                                                                        {activity.userName}
                                                                    </span>{' '}
                                                                    {activity.action}{' '}
                                                                    <span className="font-medium text-gray-900">
                                                                        {activity.targetTitle}
                                                                    </span>
                                                                </p>
                                                                {activity.content && (
                                                                    <p className="text-xs text-gray-500 mt-1 bg-gray-50 p-2 rounded">
                                                                        {activity.content}
                                                                    </p>
                                                                )}
                                                            </div>
                                                            <div className="text-right whitespace-nowrap">
                                                                <time className="text-xs text-gray-500">
                                                                    {activity.timeAgo}
                                                                </time>
                                                                <img
                                                                    src={activity.userAvatar}
                                                                    className="h-6 w-6 rounded-full mt-1 ml-auto"
                                                                    alt={activity.userName}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="border-t border-gray-200 p-6 bg-gray-50">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600">
                                Showing {filteredActivities.length} of {activities.length} activities
                            </p>
                            <button
                                onClick={onClose}
                                className="btn btn-secondary"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
