import { Bell, Search, Plus, Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
    onToggleSidebar: () => void;
}

export default function Header({ onToggleSidebar }: HeaderProps) {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [searchValue, setSearchValue] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchValue.trim()) {
            toast.info(`Searching for "${searchValue}"...`);
            // In a real app, this would filter the list or navigate to search results
        }
    };

    const handleNewDocument = () => {
        const newId = Math.random().toString(36).substr(2, 9);
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1000)),
            {
                loading: 'Creating new document...',
                success: () => {
                    navigate(`/document/${newId}`);
                    return 'Document created!';
                },
                error: 'Failed to create document',
            }
        );
    };

    const handleNotifications = () => {
        toast.success('You have 3 new notifications', {
            description: 'Sarah edited "Q4 Strategy" 5 mins ago',
        });
    };

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
            <div className="flex items-center flex-1">
                <button
                    onClick={onToggleSidebar}
                    className="p-2 mr-4 text-gray-400 hover:text-gray-500 md:hidden focus:outline-none"
                >
                    <Menu className="h-6 w-6" />
                </button>
                <Link to="/dashboard" className="text-xl font-semibold text-gray-800 mr-8 hover:text-primary-600 transition-colors hidden md:block">
                    All Documents
                </Link>
                <form onSubmit={handleSearch} className="relative w-96 max-w-lg">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-gray-100 rounded-full leading-5 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-150 ease-in-out"
                        placeholder="Search documents... (Press Enter)"
                    />
                </form>
            </div>

            <div className="flex items-center space-x-4">
                <button
                    onClick={handleNewDocument}
                    className="flex items-center btn btn-primary rounded-full px-4 py-1.5 text-sm transform active:scale-95 transition-transform"
                >
                    <Plus className="h-4 w-4 mr-1" />
                    New
                </button>

                <button
                    onClick={handleNotifications}
                    className="p-2 ml-2 text-gray-400 hover:text-gray-500 relative transition-colors"
                >
                    <Bell className="h-6 w-6" />
                    <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </button>

                <div className="ml-2 flex items-center">
                    <Link to="/settings" title="Settings">
                        {user ? (
                            <img
                                className="h-8 w-8 rounded-full border border-gray-200 hover:ring-2 hover:ring-primary-500 transition-all cursor-pointer"
                                src={user.avatar}
                                alt={user.name}
                                title={user.name}
                            />
                        ) : (
                            <div className="h-8 w-8 rounded-full bg-gray-200" />
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
}
