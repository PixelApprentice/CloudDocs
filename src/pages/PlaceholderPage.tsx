interface PlaceholderPageProps {
    title: string;
    description?: string;
    icon: any;
}

export default function PlaceholderPage({ title, description, icon: Icon }: PlaceholderPageProps) {
    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-8rem)] text-center px-4">
            <div className="bg-gray-100 p-6 rounded-full mb-6">
                <Icon className="h-12 w-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-500 max-w-sm">
                {description || "This feature is currently under development. Check back soon for updates!"}
            </p>
            <button className="mt-8 btn btn-primary">
                Return to Dashboard
            </button>
        </div>
    );
}
