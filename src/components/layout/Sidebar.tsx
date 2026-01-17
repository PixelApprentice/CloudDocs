import { Layout, FileText, Star, Clock, Trash, Settings, Folder, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { documentService } from '../../services/documentService';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const navigation = [
    { name: 'All Documents', href: '/dashboard', icon: FileText },
    { name: 'Shared with Me', href: '/shared', icon: Layout },
    { name: 'Starred', href: '/starred', icon: Star },
    { name: 'Recent', href: '/recent', icon: Clock },
];



const bottomNav = [
    { name: 'Trash', href: '/trash', icon: Trash },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const location = useLocation();
    const navigate = useNavigate();
    const [folders, setFolders] = useState<{ name: string; href: string; count: number }[]>([]);

    useEffect(() => {
        const fetchFolders = async () => {
            const data = await documentService.getFolders();
            setFolders(data);
        };
        fetchFolders();
    }, []);

    return (
        <>
            {/* Mobile overlay */}
            <div
                className={clsx(
                    "fixed inset-0 z-40 bg-gray-600 bg-opacity-75 transition-opacity lg:hidden",
                    isOpen ? "opacity-100 ease-out duration-300" : "opacity-0 ease-in duration-200 pointer-events-none"
                )}
                onClick={onClose}
            ></div>

            <div className={clsx(
                "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-text transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex items-center justify-between h-16 px-6 bg-sidebar">
                    <div className="flex items-center">
                        <FileText className="h-8 w-8 text-primary-500 mr-2" />
                        <span className="text-xl font-bold text-white">CloudDocs</span>
                    </div>
                    <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <div className="px-4 py-4">
                    <button
                        onClick={() => {
                            const newId = Math.random().toString(36).substr(2, 9);
                            navigate(`/document/${newId}`);
                        }}
                        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center transition-colors"
                    >
                        <span className="mr-2">+</span> New Document
                    </button>
                </div>

                <div className="px-4 mb-2">
                    <div className="relative">
                        <input type="text" placeholder="Search..." className="w-full bg-sidebar-active/50 border-none text-sm text-white placeholder-gray-500 rounded-md py-2 pl-3 focus:ring-1 focus:ring-gray-500" />
                    </div>
                </div>

                <nav className="flex-1 px-2 space-y-1 overflow-y-auto">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={clsx(
                                    isActive ? 'bg-sidebar-active text-white' : 'text-gray-400 hover:bg-sidebar-hover hover:text-white',
                                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors'
                                )}
                            >
                                <item.icon className={clsx(isActive ? 'text-primary-500' : 'text-gray-500 group-hover:text-gray-300', 'mr-3 flex-shrink-0 h-5 w-5')} />
                                {item.name}
                            </Link>
                        );
                    })}

                    <div className="mt-8">
                        <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Folders
                        </h3>
                        <div className="mt-1 space-y-1">
                            {folders.map((folder) => (
                                <Link
                                    key={folder.name}
                                    to={folder.href}
                                    className="group flex items-center px-3 py-2 text-sm font-medium text-gray-400 rounded-md hover:text-white hover:bg-sidebar-hover transition-colors"
                                >
                                    <Folder className="flex-shrink-0 h-4 w-4 mr-3 text-gray-500 group-hover:text-gray-300" />
                                    <span className="flex-1">{folder.name}</span>
                                    {folder.count !== undefined && (
                                        <span className="bg-gray-800 ml-3 py-0.5 px-2 rounded-full text-xs font-medium text-gray-400 group-hover:text-white">
                                            {folder.count}
                                        </span>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </div>
                </nav>

                <div className="px-2 pb-4 mt-auto space-y-1">
                    {bottomNav.map((item) => (
                        <Link
                            key={item.name}
                            to={item.href}
                            className="text-gray-400 hover:bg-sidebar-hover hover:text-white group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors"
                        >
                            <item.icon className="mr-3 flex-shrink-0 h-5 w-5 text-gray-500 group-hover:text-gray-300" />
                            {item.name}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
