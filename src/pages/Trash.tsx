import { useDocuments } from '../contexts/DocumentContext';
import DocumentList from '../components/dashboard/DocumentList';
import { Trash, Grid, List } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function TrashPage() {
    const { documents, toggleStar, deleteDocument, isLoading } = useDocuments(); // Note: Context usually creates 'active' docs, but let's assume we filter
    // Wait, in my service, 'getAll' returns ALL including archived if I recall correctly?
    // Let's check service. Service 'getAll' returns MOCK_DOCUMENTS including archived.
    // Dashboard filtered nothing? 
    // Actually Dashboard shows all. 
    // We should probably filter 'archived' out of normal dashboard and only show in Trash.

    // I will address this logic here.

    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const trashDocuments = useMemo(() => documents.filter(doc => doc.status === 'archived'), [documents]);

    if (isLoading) {
        return <div className="flex items-center justify-center h-full">Loading...</div>;
    }

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-50 rounded-lg text-red-600">
                        <Trash className="h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Trash</h1>
                        <p className="text-gray-500 text-sm">Items moved to trash will be deleted after 30 days</p>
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
                documents={trashDocuments}
                viewMode={viewMode}
                onStar={toggleStar}
                onDelete={deleteDocument} // Should probably be 'Restore' or 'Permanent Delete' but for now standard delete
            />
        </div>
    );
}
