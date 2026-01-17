import { User, Bell, Palette } from 'lucide-react';

export default function Settings() {
    return (
        <div className="max-w-4xl mx-auto py-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1>

            <div className="bg-white shadow rounded-lg divide-y divide-gray-200">
                {/* Profile Section */}
                <div className="p-6">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="bg-primary-100 p-2 rounded-lg">
                            <User className="w-6 h-6 text-primary-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-medium text-gray-900">Profile Information</h2>
                            <p className="text-sm text-gray-500">Update your account's profile information and email address.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-6 sm:gap-x-6">
                        <div className="sm:col-span-3">
                            <label htmlFor="first-name" className="block text-sm font-medium text-gray-700">First name</label>
                            <input type="text" name="first-name" id="first-name" className="mt-1 input" defaultValue="John" />
                        </div>
                        <div className="sm:col-span-3">
                            <label htmlFor="last-name" className="block text-sm font-medium text-gray-700">Last name</label>
                            <input type="text" name="last-name" id="last-name" className="mt-1 input" defaultValue="Doe" />
                        </div>
                        <div className="sm:col-span-6">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                            <input type="email" name="email" id="email" className="mt-1 input" defaultValue="john.doe@example.com" />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="p-6">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="bg-yellow-100 p-2 rounded-lg">
                            <Bell className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-medium text-gray-900">Notifications</h2>
                            <p className="text-sm text-gray-500">Manage how you receive notifications.</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="flex-grow flex flex-col">
                                <span className="text-sm font-medium text-gray-900">Email Notifications</span>
                                <span className="text-sm text-gray-500">Get emails about new comments and shares.</span>
                            </span>
                            <button type="button" className="bg-primary-600 relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500" aria-pressed="true">
                                <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"></span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Appearance */}
                <div className="p-6">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="bg-purple-100 p-2 rounded-lg">
                            <Palette className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-medium text-gray-900">Appearance</h2>
                            <p className="text-sm text-gray-500">Customize the look and feel of the application.</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 bg-gray-50">Light</button>
                        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Dark</button>
                        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">System</button>
                    </div>
                </div>

                <div className="px-4 py-3 bg-gray-50 text-right sm:px-6 rounded-b-lg">
                    <button type="submit" className="btn btn-primary">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
