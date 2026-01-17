import { useDocuments } from '../contexts/DocumentContext';
import DocumentList from '../components/dashboard/DocumentList';
import { Share2, Grid, List } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function Shared() {
    const { documents, toggleStar, deleteDocument, isLoading } = useDocuments();
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const sharedDocuments = useMemo(() => documents.filter(doc => (doc.collaborators && doc.collaborators.length > 0) && doc.status !== 'archived'), [documents]);

    if (isLoading) {
        return <div className="flex items-center justify-center h-full">Loading documents...</div>;
    }

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                        <Share2 className="h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Shared with Me</h1>
                        <p className="text-gray-500 text-sm">Documents shared by other team members</p>
                    </div>
                </div>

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
            </div>

            <DocumentList
                documents={sharedDocuments}
                viewMode={viewMode}
                onStar={toggleStar}
                onDelete={deleteDocument}
            />
        </div>
    );
}
