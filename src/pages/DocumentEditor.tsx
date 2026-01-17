import { useParams } from 'react-router-dom';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import EditorToolbar from '../components/editor/EditorToolbar';
import ShareModal from '../components/shared/ShareModal';
import VersionHistoryModal from '../components/shared/VersionHistoryModal';
import ActivityLogModal from '../components/shared/ActivityLogModal';
import { useState } from 'react';
import { Share2, History, Activity } from 'lucide-react';

export default function DocumentEditor() {
    const { id } = useParams();
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [isVersionHistoryOpen, setIsVersionHistoryOpen] = useState(false);
    const [isActivityLogOpen, setIsActivityLogOpen] = useState(false);

    // Mock data fetching based on ID - using ID to silence unused var warning
    const documentTitle = id === 'new' ? 'Untitled Document' : "Q4 Strategy Document";

    const editor = useEditor({
        extensions: [
            StarterKit,
        ],
        content: `
      <h1>${documentTitle}</h1>
      <p>This is a simulated document content. Start editing to see the magic happen!</p>
      <p>Features to try:</p>
      <ul>
        <li>Bold, Italic, Strikethrough</li>
        <li>Headings (H1, H2, H3)</li>
        <li>Lists (Bullet, Ordered)</li>
        <li>Code blocks</li>
      </ul>
      <blockquote>"Collaboration is the key to success."</blockquote>
    `,
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[500px] p-8',
            },
        },
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 min-h-[calc(100vh-8rem)] flex flex-col">
            <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-gray-900">{documentTitle}</h1>
                    <span className="text-xs text-green-600 flex items-center mt-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5"></span>
                        Saved
                    </span>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="flex -space-x-2">
                        <img className="w-8 h-8 rounded-full border-2 border-white" src="https://ui-avatars.com/api/?name=Sarah+Wilson&background=random" alt="Sarah" />
                        <img className="w-8 h-8 rounded-full border-2 border-white" src="https://ui-avatars.com/api/?name=Mike+Chen&background=random" alt="Mike" />
                    </div>
                    <button
                        onClick={() => setIsActivityLogOpen(true)}
                        className="btn btn-secondary flex items-center px-3 py-2"
                        title="View Activity Log"
                    >
                        <Activity className="w-4 h-4 sm:mr-2" />
                        <span className="hidden sm:inline">Activity</span>
                    </button>
                    <button
                        onClick={() => setIsVersionHistoryOpen(true)}
                        className="btn btn-secondary flex items-center px-3 py-2"
                        title="View Version History"
                    >
                        <History className="w-4 h-4 sm:mr-2" />
                        <span className="hidden sm:inline">History</span>
                    </button>
                    <button
                        onClick={() => setIsShareModalOpen(true)}
                        className="btn btn-primary flex items-center px-4 py-2"
                    >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                    </button>
                </div>
            </div>

            <EditorToolbar editor={editor} />

            <div className="flex-1 overflow-y-auto bg-gray-50/50">
                <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 bg-white min-h-full my-8 shadow-sm rounded-lg">
                    <EditorContent editor={editor} />
                </div>
            </div>

            <ShareModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                documentId={id || '1'}
                documentTitle={documentTitle}
            />

            <VersionHistoryModal
                isOpen={isVersionHistoryOpen}
                onClose={() => setIsVersionHistoryOpen(false)}
                documentId={id || '1'}
                documentTitle={documentTitle}
                onRestore={(version) => {
                    console.log('Restoring version:', version);
                    // In production: reload document content from restored version
                }}
            />

            <ActivityLogModal
                isOpen={isActivityLogOpen}
                onClose={() => setIsActivityLogOpen(false)}
                documentId={id}
            />
        </div>
    );
}
