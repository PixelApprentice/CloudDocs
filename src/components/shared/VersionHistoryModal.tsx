import { X, Clock, RotateCcw, Download, Eye, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { versionService, type DocumentVersion } from '../../services/versionService';
import { toast } from 'sonner';
import clsx from 'clsx';

interface VersionHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    documentId: string;
    documentTitle: string;
    onRestore?: (version: number) => void;
}

export default function VersionHistoryModal({
    isOpen,
    onClose,
    documentId,
    documentTitle,
    onRestore
}: VersionHistoryModalProps) {
    const [versions, setVersions] = useState<DocumentVersion[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedVersion, setSelectedVersion] = useState<DocumentVersion | null>(null);

    useEffect(() => {
        if (isOpen && documentId) {
            loadVersionHistory();
        }
    }, [isOpen, documentId]);

    const loadVersionHistory = async () => {
        setIsLoading(true);
        try {
            const data = await versionService.getVersionHistory(documentId);
            setVersions(data);
        } catch (error) {
            toast.error('Failed to load version history');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRestore = async (version: number) => {
        try {
            await versionService.restoreVersion(documentId, version);
            toast.success(`Restored to version ${version}`);
            if (onRestore) {
                onRestore(version);
            }
            await loadVersionHistory();
        } catch (error) {
            toast.error('Failed to restore version');
            console.error(error);
        }
    };

    const handlePreview = (version: DocumentVersion) => {
        setSelectedVersion(version);
        toast.info(`Previewing version ${version.version}`);
    };

    const handleDownload = (version: DocumentVersion) => {
        toast.success(`Downloading version ${version.version}`);
        // In production: trigger download from S3
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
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
                <div className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Version History</h2>
                            <p className="text-sm text-gray-500 mt-1">{documentTitle}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {isLoading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="text-gray-400">Loading version history...</div>
                            </div>
                        ) : versions.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                                <FileText className="h-12 w-12 mb-4" />
                                <p>No version history available</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {versions.map((version, index) => (
                                    <div
                                        key={version.id}
                                        className={clsx(
                                            "border rounded-lg p-4 transition-all hover:shadow-md",
                                            index === 0
                                                ? "border-primary-200 bg-primary-50"
                                                : "border-gray-200 bg-white",
                                            selectedVersion?.id === version.id && "ring-2 ring-primary-500"
                                        )}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start space-x-4 flex-1">
                                                <img
                                                    src={version.createdBy.avatar}
                                                    alt={version.createdBy.name}
                                                    className="w-10 h-10 rounded-full"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center space-x-2">
                                                        <h3 className="text-sm font-semibold text-gray-900">
                                                            Version {version.version}
                                                        </h3>
                                                        {index === 0 && (
                                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                                                Current
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-gray-600 mt-1">
                                                        {version.changes}
                                                    </p>
                                                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                                        <span className="flex items-center">
                                                            <Clock className="h-3 w-3 mr-1" />
                                                            {version.timeAgo}
                                                        </span>
                                                        <span>by {version.createdBy.name}</span>
                                                        <span>{formatFileSize(version.size)}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex items-center space-x-2 ml-4">
                                                <button
                                                    onClick={() => handlePreview(version)}
                                                    className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                                    title="Preview"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDownload(version)}
                                                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Download"
                                                >
                                                    <Download className="h-4 w-4" />
                                                </button>
                                                {index !== 0 && (
                                                    <button
                                                        onClick={() => handleRestore(version.version)}
                                                        className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="Restore this version"
                                                    >
                                                        <RotateCcw className="h-4 w-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="border-t border-gray-200 p-6 bg-gray-50">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600">
                                {versions.length} version{versions.length !== 1 ? 's' : ''} available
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
