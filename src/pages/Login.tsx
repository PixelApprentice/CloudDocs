import { Link } from 'react-router-dom';

export default function Login() {
    return (
        <div>
            <form className="space-y-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email address
                    </label>
                    <div className="mt-1">
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="input"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <div className="mt-1">
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="input"
                        />
                    </div>
                </div>

                <div>
                    <button
                        type="submit"
                        className="w-full btn btn-primary"
                    >
                        Sign in
                    </button>
                </div>
            </form>

            <div className="mt-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">
                            Or
                        </span>
                    </div>
                </div>
                <div className="mt-6 text-center">
                    <Link to="/auth/register" className="text-primary-600 hover:text-primary-500 font-medium">Create an account</Link>
                </div>
            </div>
        </div>
    );
}
