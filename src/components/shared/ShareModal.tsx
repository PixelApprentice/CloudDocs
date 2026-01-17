import { X, Copy, Check, Globe, Lock, Mail, Trash2, UserPlus } from 'lucide-react';
import { useState, useEffect, type FormEvent } from 'react';
import { toast } from 'sonner';
import {
    sharingService,
    type SharedUser,
    type SharePermission,
    type ShareAccessLevel,
    type ShareInvitation
} from '../../services/sharingService';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    documentId: string;
    documentTitle: string;
}

export default function ShareModal({ isOpen, onClose, documentId, documentTitle }: ShareModalProps) {
    const [copied, setCopied] = useState(false);
    const [email, setEmail] = useState('');
    const [permission, setPermission] = useState<SharePermission>('view');
    const [accessLevel, setAccessLevel] = useState<ShareAccessLevel>('restricted');
    const [sharedUsers, setSharedUsers] = useState<SharedUser[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [searchResults, setSearchResults] = useState<Array<{ email: string; name: string; avatar: string }>>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Load shared users and settings when modal opens
    useEffect(() => {
        if (isOpen && documentId) {
            loadShareData();
        }
    }, [isOpen, documentId]);

    const loadShareData = async () => {
        setIsLoading(true);
        try {
            const [users, settings] = await Promise.all([
                sharingService.getSharedUsers(documentId),
                sharingService.getShareSettings(documentId)
            ]);
            setSharedUsers(users);
            setAccessLevel(settings.accessLevel);
        } catch (error) {
            toast.error('Failed to load sharing settings');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    // Search users as they type
    useEffect(() => {
        const searchUsers = async () => {
            if (email.length > 2) {
                try {
                    const results = await sharingService.searchUsers(email);
                    setSearchResults(results);
                    setShowSuggestions(results.length > 0);
                } catch (error) {
                    console.error('Search failed:', error);
                }
            } else {
                setSearchResults([]);
                setShowSuggestions(false);
            }
        };

        const debounce = setTimeout(searchUsers, 300);
        return () => clearTimeout(debounce);
    }, [email]);

    const handleCopyLink = async () => {
        try {
            // Generate a shareable link
            const shareLink = await sharingService.generateShareLink(documentId, permission);
            await navigator.clipboard.writeText(shareLink.url);
            setCopied(true);
            toast.success('Link copied to clipboard');
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            toast.error('Failed to copy link');
            console.error(error);
        }
    };

    const handleShareWithUser = async (e: FormEvent) => {
        e.preventDefault();

        if (!email || !email.includes('@')) {
            toast.error('Please enter a valid email address');
            return;
        }

        // Check if user already has access
        if (sharedUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            toast.error('This user already has access');
            return;
        }

        setIsSending(true);
        try {
            const invitation: ShareInvitation = {
                email,
                permission,
                notifyUser: true
            };

            const newUser = await sharingService.shareWithUser(documentId, invitation);
            setSharedUsers([...sharedUsers, newUser]);
            setEmail('');
            setShowSuggestions(false);
            toast.success(`Shared with ${email}`);
        } catch (error) {
            toast.error('Failed to share document');
            console.error(error);
        } finally {
            setIsSending(false);
        }
    };

    const handlePermissionChange = async (userId: string, newPermission: SharePermission) => {
        if (newPermission === 'owner') {
            toast.error('Cannot change owner permission');
            return;
        }

        try {
            const updatedUser = await sharingService.updateUserPermission(documentId, userId, newPermission);
            setSharedUsers(sharedUsers.map(u => u.userId === userId ? updatedUser : u));
            toast.success('Permission updated');
        } catch (error) {
            toast.error('Failed to update permission');
            console.error(error);
        }
    };

    const handleRemoveUser = async (userId: string, userName: string) => {
        if (!confirm(`Remove ${userName}'s access to this document?`)) {
            return;
        }

        try {
            await sharingService.removeUserAccess(documentId, userId);
            setSharedUsers(sharedUsers.filter(u => u.userId !== userId));
            toast.success(`Removed ${userName}'s access`);
        } catch (error) {
            toast.error('Failed to remove access');
            console.error(error);
        }
    };

    const handleAccessLevelChange = async (newAccessLevel: ShareAccessLevel) => {
        try {
            await sharingService.updateShareSettings(documentId, { accessLevel: newAccessLevel });
            setAccessLevel(newAccessLevel);
            toast.success(`Access changed to ${newAccessLevel === 'public' ? 'public' : 'restricted'}`);
        } catch (error) {
            toast.error('Failed to update access level');
            console.error(error);
        }
    };

    const selectSuggestion = (suggestion: { email: string; name: string }) => {
        setEmail(suggestion.email);
        setShowSuggestions(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={onClose}>
                    <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
                </div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-visible shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <h3 className="text-lg font-medium text-gray-900">Share "{documentTitle}"</h3>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="px-6 py-6 space-y-6">
                        {/* Add People */}
                        <form onSubmit={handleShareWithUser}>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <UserPlus className="w-4 h-4 inline mr-1" />
                                Add people
                            </label>
                            <div className="flex space-x-2 relative">
                                <div className="flex-1 relative">
                                    <input
                                        type="email"
                                        placeholder="Enter email address"
                                        className="input w-full"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        onFocus={() => email.length > 2 && setShowSuggestions(true)}
                                        disabled={isSending}
                                    />
                                    {/* User suggestions dropdown */}
                                    {showSuggestions && searchResults.length > 0 && (
                                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                                            {searchResults.map((result, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => selectSuggestion(result)}
                                                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3"
                                                >
                                                    <img src={result.avatar} alt="" className="w-8 h-8 rounded-full" />
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">{result.name}</p>
                                                        <p className="text-xs text-gray-500">{result.email}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <select
                                    value={permission}
                                    onChange={(e) => setPermission(e.target.value as SharePermission)}
                                    className="block rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                                    disabled={isSending}
                                >
                                    <option value="view">Viewer</option>
                                    <option value="comment">Commenter</option>
                                    <option value="edit">Editor</option>
                                </select>
                                <button
                                    type="submit"
                                    className="btn btn-primary flex items-center"
                                    disabled={!email || isSending}
                                >
                                    <Mail className="w-4 h-4 mr-1" />
                                    {isSending ? 'Sending...' : 'Send'}
                                </button>
                            </div>
                        </form>

                        {/* People with access */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-500 mb-3">
                                People with access ({sharedUsers.length})
                            </h4>
                            {isLoading ? (
                                <div className="text-center py-4 text-gray-400">Loading...</div>
                            ) : (
                                <div className="space-y-3 max-h-64 overflow-y-auto">
                                    {sharedUsers.map((user) => (
                                        <div key={user.userId} className="flex items-center justify-between py-2">
                                            <div className="flex items-center flex-1 min-w-0">
                                                <img className="h-8 w-8 rounded-full flex-shrink-0" src={user.avatar} alt="" />
                                                <div className="ml-3 min-w-0 flex-1">
                                                    <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                                                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                                </div>
                                            </div>
                                            <div className="ml-4 flex items-center space-x-2">
                                                {user.permission === 'owner' ? (
                                                    <span className="text-sm text-gray-500 font-medium">Owner</span>
                                                ) : (
                                                    <>
                                                        <select
                                                            value={user.permission}
                                                            onChange={(e) => handlePermissionChange(user.userId, e.target.value as SharePermission)}
                                                            className="text-sm border-gray-300 rounded focus:ring-primary-500 focus:border-primary-500"
                                                        >
                                                            <option value="view">Viewer</option>
                                                            <option value="comment">Commenter</option>
                                                            <option value="edit">Editor</option>
                                                        </select>
                                                        <button
                                                            onClick={() => handleRemoveUser(user.userId, user.name)}
                                                            className="text-gray-400 hover:text-red-600 transition-colors"
                                                            title="Remove access"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* General Access */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-500 mb-3">General access</h4>
                            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                                <div className="flex items-center flex-1">
                                    <div className="p-2 bg-gray-100 rounded-full mr-3">
                                        {accessLevel === 'restricted' ?
                                            <Lock className="w-4 h-4 text-gray-500" /> :
                                            <Globe className="w-4 h-4 text-green-500" />
                                        }
                                    </div>
                                    <div className="flex-1">
                                        <select
                                            className="block w-full pl-0 py-0 border-none text-sm font-medium text-gray-900 focus:ring-0 cursor-pointer"
                                            value={accessLevel}
                                            onChange={(e) => handleAccessLevelChange(e.target.value as ShareAccessLevel)}
                                        >
                                            <option value="restricted">Restricted</option>
                                            <option value="public">Anyone with the link</option>
                                        </select>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {accessLevel === 'restricted'
                                                ? 'Only people with access can open with the link'
                                                : 'Anyone on the internet with the link can view'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center rounded-b-lg">
                        <button
                            onClick={handleCopyLink}
                            className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
                        >
                            {copied ? <Check className="w-4 h-4 mr-1.5" /> : <Copy className="w-4 h-4 mr-1.5" />}
                            {copied ? 'Link copied' : 'Copy link'}
                        </button>
                        <button onClick={onClose} className="btn btn-primary px-6">Done</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
