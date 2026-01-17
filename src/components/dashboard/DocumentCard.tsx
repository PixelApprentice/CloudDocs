import { FileText, MoreVertical, Star, Trash2, Edit, Share2 } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';

interface DocumentCardProps {
    id: string;
    title: string;
    version: number;
    updatedAt: string;
    status: 'published' | 'draft' | 'archived';
    isStarred?: boolean;
    author: {
        name: string;
        avatar: string;
    };
    collaborators?: {
        name: string;
        avatar: string;
    }[];
    viewMode?: 'grid' | 'list';
    onStar?: () => void;
    onDelete?: () => void;
}

const statusColors = {
    published: 'bg-green-100 text-green-800',
    draft: 'bg-blue-100 text-blue-800',
    archived: 'bg-gray-100 text-gray-800',
};

export default function DocumentCard({
    id,
    title,
    version,
    updatedAt,
    status,
    isStarred,
    author,
    collaborators = [],
    viewMode = 'grid',
    onStar,
    onDelete
}: DocumentCardProps) {
    const [showMenu, setShowMenu] = useState(false);

    const handleShare = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toast.success('Share dialog opened');
        setShowMenu(false);
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (onDelete) onDelete();
        setShowMenu(false);
    };

    if (viewMode === 'list') {
        return (
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow flex items-center justify-between group">
                <div className="flex items-center flex-1 min-w-0">
                    <div className="p-2 bg-primary-50 rounded-lg text-primary-600 mr-4">
                        <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <Link to={`/document/${id}`} className="block">
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors truncate" title={title}>
                                {title}
                            </h3>
                        </Link>
                        <p className="text-xs text-gray-500 mt-0.5">Version {version} · {updatedAt} · by {author.name}</p>
                    </div>
                </div>

                <div className="flex items-center space-x-4 ml-4">
                    <span className={clsx("inline-flex items-center px-2 py-0.5 rounded text-xs font-medium", statusColors[status])}>
                        {status}
                    </span>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={(e) => { e.preventDefault(); onStar && onStar(); }}
                            className="text-gray-400 hover:text-yellow-400 transition-colors"
                        >
                            <Star className={clsx("h-5 w-5", isStarred && "text-yellow-400 fill-current")} />
                        </button>
                        <button className="text-gray-400 hover:text-gray-600 relative" onClick={() => setShowMenu(!showMenu)}>
                            <MoreVertical className="h-5 w-5" />
                            {showMenu && (
                                <div className="absolute right-0 top-6 w-48 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-100">
                                    <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center" onClick={handleShare}>
                                        <Share2 className="w-4 h-4 mr-2" /> Share
                                    </div>
                                    <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center">
                                        <Edit className="w-4 h-4 mr-2" /> Rename
                                    </div>
                                    <div className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer flex items-center" onClick={handleDelete}>
                                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                                    </div>
                                </div>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow relative group flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                    <FileText className="h-6 w-6" />
                </div>
                <div className="flex space-x-2 relative">
                    <button
                        onClick={(e) => { e.preventDefault(); onStar && onStar(); }}
                        className="text-gray-400 hover:text-yellow-400 transition-colors"
                        title={isStarred ? "Unstar" : "Star"}
                    >
                        <Star className={clsx("h-5 w-5", isStarred && "text-yellow-400 fill-current")} />
                    </button>
                    <button
                        className="text-gray-400 hover:text-gray-600"
                        onClick={(e) => { e.preventDefault(); setShowMenu(!showMenu); }}
                    >
                        <MoreVertical className="h-5 w-5" />
                    </button>

                    {showMenu && (
                        <div className="absolute right-0 top-8 w-48 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-100" onMouseLeave={() => setShowMenu(false)}>
                            <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center" onClick={handleShare}>
                                <Share2 className="w-4 h-4 mr-2" /> Share
                            </div>
                            <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center">
                                <Edit className="w-4 h-4 mr-2" /> Rename
                            </div>
                            <div className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer flex items-center" onClick={handleDelete}>
                                <Trash2 className="w-4 h-4 mr-2" /> Delete
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="mb-4 flex-1">
                <div className="flex items-center space-x-2 mb-1">
                    <span className={clsx("inline-flex items-center px-2 py-0.5 rounded text-xs font-medium", statusColors[status])}>
                        {status}
                    </span>
                </div>
                <Link to={`/document/${id}`} className="block">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors truncate" title={title}>
                        {title}
                    </h3>
                </Link>
                <p className="text-sm text-gray-500 mt-1">Version {version} · {updatedAt}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                <div className="flex items-center space-x-2">
                    <img
                        src={author.avatar}
                        alt={author.name}
                        className="h-6 w-6 rounded-full"
                        title={author.name}
                    />
                    <span className="text-xs text-gray-500">{author.name}</span>
                </div>
                {collaborators.length > 0 && (
                    <div className="flex -space-x-2">
                        {collaborators.map((c, i) => (
                            <img
                                key={i}
                                src={c.avatar}
                                alt={c.name}
                                className="h-6 w-6 rounded-full border-2 border-white ring-1 ring-gray-100"
                                title={c.name}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
