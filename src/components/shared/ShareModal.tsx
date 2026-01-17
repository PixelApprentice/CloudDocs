import { X, Copy, Check, Globe, Lock } from 'lucide-react';
import { useState } from 'react';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    documentTitle: string;
}

export default function ShareModal({ isOpen, onClose, documentTitle }: ShareModalProps) {
    const [copied, setCopied] = useState(false);
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('view');
    const [access, setAccess] = useState('restricted');

    if (!isOpen) return null;

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={onClose}>
                    <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
                </div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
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
                        <div>
                            <div className="flex space-x-2">
                                <input
                                    type="email"
                                    placeholder="Add people, groups, or emails"
                                    className="input flex-1"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="block rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                                >
                                    <option value="view">Viewer</option>
                                    <option value="comment">Commenter</option>
                                    <option value="edit">Editor</option>
                                </select>
                                <button className="btn btn-primary" disabled={!email}>Send</button>
                            </div>
                        </div>

                        {/* People with access */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-500 mb-3">People with access</h4>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <img className="h-8 w-8 rounded-full" src="https://ui-avatars.com/api/?name=You&background=random" alt="" />
                                        <div className="ml-3">
                                            <p className="text-sm font-medium text-gray-900">You</p>
                                            <p className="text-xs text-gray-500">owner@example.com</p>
                                        </div>
                                    </div>
                                    <span className="text-sm text-gray-500">Owner</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <img className="h-8 w-8 rounded-full" src="https://ui-avatars.com/api/?name=Sarah+Wilson&background=random" alt="" />
                                        <div className="ml-3">
                                            <p className="text-sm font-medium text-gray-900">Sarah Wilson</p>
                                            <p className="text-xs text-gray-500">sarah@example.com</p>
                                        </div>
                                    </div>
                                    <select className="text-sm border-none focus:ring-0 text-gray-500">
                                        <option>Editor</option>
                                        <option>Viewer</option>
                                        <option>Remove</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* General Access */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-500 mb-3">General access</h4>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className="p-2 bg-gray-100 rounded-full mr-3">
                                        {access === 'restricted' ? <Lock className="w-4 h-4 text-gray-500" /> : <Globe className="w-4 h-4 text-green-500" />}
                                    </div>
                                    <div>
                                        <select
                                            className="block w-full pl-0 py-0 border-none text-sm font-medium text-gray-900 focus:ring-0 cursor-pointer"
                                            value={access}
                                            onChange={(e) => setAccess(e.target.value)}
                                        >
                                            <option value="restricted">Restricted</option>
                                            <option value="public">Anyone with the link</option>
                                        </select>
                                        <p className="text-xs text-gray-500">
                                            {access === 'restricted'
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
