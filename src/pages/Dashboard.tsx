import { FileText, Users, Clock, Database, Grid, List, Filter } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import DocumentList from '../components/dashboard/DocumentList';
import ActivitySidebar from '../components/dashboard/ActivitySidebar';
import { useState, useMemo, useEffect } from 'react';
import { toast } from 'sonner';
import { useDocuments } from '../contexts/DocumentContext';
import { activityService } from '../services/activityService';
import clsx from 'clsx';

export default function Dashboard() {
    const { documents, toggleStar, deleteDocument, isLoading } = useDocuments();
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [filterType, setFilterType] = useState<'all' | 'doc' | 'sheet' | 'slide'>('all');
    const [showFilters, setShowFilters] = useState(false);
    const [activeUsers, setActiveUsers] = useState<{ id: string; name: string; avatar: string; status: string }[]>([]);

    useEffect(() => {
        activityService.getActiveUsers().then(setActiveUsers);
    }, []);

    // Calculate Stats
    const stats = useMemo(() => {
        const total = documents.length;

        const collaborators = new Set();
        documents.forEach(doc => {
            if (doc.collaborators) {
                doc.collaborators.forEach(c => collaborators.add(c.name));
            }
        });
        const activeCollaborators = collaborators.size;

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const editsThisWeek = documents.filter(doc => new Date(doc.updatedAtDate) > oneWeekAgo).length;

        return {
            total,
            collaborators: activeCollaborators,
            editsThisWeek
        };
    }, [documents]);

    const filteredDocuments = useMemo(() => {
        let result = documents.filter(doc => doc.status !== 'archived');
        if (filterType !== 'all') {
            result = result.filter(doc => doc.type === filterType);
        }
        return result;
    }, [documents, filterType]);

    const handleSort = (type: string) => {
        toast.success(`Sorted by ${type}`);
        // Sorting logic is handled by service mostly or we can add local sort state here
    };

    if (isLoading) {
        return <div className="flex items-center justify-center h-full">Loading documents...</div>;
    }

    return (
        <div className="flex flex-col md:flex-row gap-6 h-full">
            <div className="flex-1 space-y-6 overflow-y-auto">
                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatsCard
                        title="Total Documents"
                        value={stats.total}
                        icon={FileText}
                        color="bg-blue-50 text-blue-600"
                    />
                    <StatsCard
                        title="Active Collaborators"
                        value={stats.collaborators}
                        icon={Users}
                        color="bg-indigo-50 text-indigo-600"
                    />
                    <StatsCard
                        title="Edits This Week"
                        value={stats.editsThisWeek}
                        icon={Clock}
                        color="bg-yellow-50 text-yellow-600"
                    />
                    <StatsCard
                        title="Storage Used"
                        value="2.4 GB" // This would come from user quota service in real app
                        icon={Database}
                        color="bg-purple-50 text-purple-600"
                    />
                </div>

                {/* Active Users */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 italic">Active now:</span>
                        <div className="flex -space-x-2">
                            {activeUsers.map((user) => (
                                <img
                                    key={user.id}
                                    className="w-8 h-8 rounded-full border-2 border-white ring-2 ring-transparent hover:z-10 transition-all cursor-pointer hover:ring-2 hover:ring-green-400"
                                    src={user.avatar}
                                    alt={user.name}
                                    title={`${user.name} is ${user.status}`}
                                    onClick={() => toast.success(`${user.name} is ${user.status}`)}
                                />
                            ))}
                            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500 hover:z-10 transition-all cursor-pointer hover:bg-gray-200" onClick={() => toast.info('View all active users')}>
                                +1
                            </div>
                        </div>
                    </div>
                    <span className="text-sm text-gray-500">{filteredDocuments.length} documents</span>
                </div>

                {/* Filters & Controls */}
                <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-2 rounded-lg border border-gray-100 shadow-sm gap-4 sm:gap-0">
                    <div className="flex items-center space-x-2 flex-1 w-full sm:w-auto overflow-x-auto">
                        {['all', 'doc', 'sheet', 'slide'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilterType(type as any)}
                                className={clsx(
                                    "px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-colors whitespace-nowrap",
                                    filterType === type
                                        ? "bg-primary-50 text-primary-700"
                                        : "text-gray-600 hover:bg-gray-50"
                                )}
                            >
                                {type === 'all' ? 'All Types' : type + 's'}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                        <span className="text-sm text-gray-500 mr-2 cursor-pointer hover:text-gray-900 hidden sm:inline" onClick={() => handleSort('date')}>Sort by: <span className="font-medium text-gray-900">Last Modified</span></span>
                        <div className="flex bg-gray-100 rounded-lg p-1">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-1.5 rounded shadow-sm transition-all ${viewMode === 'grid' ? 'bg-white text-gray-800' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                <Grid className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-1.5 rounded shadow-sm transition-all ${viewMode === 'list' ? 'bg-white text-gray-800' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                <List className="h-4 w-4" />
                            </button>
                        </div>
                        <button onClick={() => setShowFilters(!showFilters)} className={`p-2 rounded-lg border transition-colors ${showFilters ? 'bg-primary-50 border-primary-200 text-primary-700' : 'text-gray-500 hover:bg-gray-50 border-transparent hover:border-gray-200'}`}>
                            <Filter className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Document Grid */}
                <DocumentList
                    documents={filteredDocuments}
                    viewMode={viewMode}
                    onStar={toggleStar}
                    onDelete={deleteDocument}
                />
            </div>

            {/* Right Sidebar - Activity */}
            <div className="w-full md:w-80 lg:w-96 flex-shrink-0 hidden xl:block">
                <ActivitySidebar />
            </div>
        </div>
    );
}
