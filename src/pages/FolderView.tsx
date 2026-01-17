import { useParams } from 'react-router-dom';
import { FolderOpen, Grid, List } from 'lucide-react';
import { useDocuments } from '../contexts/DocumentContext';
import DocumentList from '../components/dashboard/DocumentList';
import { useState } from 'react';

export default function FolderView() {
    const { name } = useParams();
    const folderName = name ? name.charAt(0).toUpperCase() + name.slice(1) : 'Folder';
    const { documents, toggleStar, deleteDocument, isLoading } = useDocuments();
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // In a real app we'd filter by folder ID or tag. 
    // Here let's simulate by filtering based on the 'tags' property we added to the mock data matching the folder name.
    const folderDocuments = documents.filter(doc =>
        doc.tags && name && doc.tags.includes(name.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                        <FolderOpen className="h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{folderName}</h1>
                        <p className="text-sm text-gray-500">Folder content</p>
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

            {isLoading ? (
                <div className="flex items-center justify-center h-full">Loading...</div>
            ) : (
                <DocumentList
                    documents={folderDocuments}
                    viewMode={viewMode}
                    onStar={toggleStar}
                    onDelete={deleteDocument}
                />
            )}
        </div>
    );
}
