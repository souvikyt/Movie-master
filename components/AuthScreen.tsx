import React, { useState } from 'react';

interface AuthScreenProps {
    onLogin: () => void;
    onAdminLogin: () => void;
}

type AuthMode = 'user' | 'admin';

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, onAdminLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [authMode, setAuthMode] = useState<AuthMode>('user');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (authMode === 'user') {
            onLogin();
        } else {
            onAdminLogin();
        }
    };

    const title = authMode === 'admin' 
        ? 'Admin Sign In' 
        : isLogin ? 'Sign In' : 'Sign Up';

    return (
        <div className="min-h-screen bg-black flex flex-col justify-center items-center p-4" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(https://picsum.photos/seed/auth-bg/1920/1080)' }}>
            <div className="absolute top-8 left-8 text-4xl font-black text-red-600">Movie Master</div>
            <div className="w-full max-w-md bg-black bg-opacity-80 rounded-lg p-8 space-y-6">
                <h1 className="text-3xl font-bold text-white text-center">{title}</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && authMode === 'user' && (
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full px-4 py-3 bg-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
                        />
                    )}
                    <input
                        type="email"
                        placeholder="Email"
                        defaultValue="alex.doe@example.com"
                        className="w-full px-4 py-3 bg-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        defaultValue="password"
                        className="w-full px-4 py-3 bg-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                    <button
                        type="submit"
                        className="w-full py-3 bg-red-600 rounded-md font-bold text-white hover:bg-red-700 transition-colors duration-300"
                    >
                         {authMode === 'admin' ? 'Sign In as Admin' : (isLogin ? 'Sign In' : 'Sign Up')}
                    </button>
                    {isLogin && authMode === 'user' && (
                        <a href="#" className="block text-center text-sm text-gray-400 hover:underline">Forgot password?</a>
                    )}
                </form>

                {authMode === 'user' && (
                    <div className="text-center text-gray-400">
                        {isLogin ? 'New to Movie Master?' : 'Already have an account?'}
                        <button onClick={() => setIsLogin(!isLogin)} className="font-semibold text-white hover:underline ml-2">
                            {isLogin ? 'Sign up now.' : 'Sign in.'}
                        </button>
                    </div>
                )}
                 <div className="text-center text-gray-400 border-t border-gray-700 pt-4 mt-4">
                    <button onClick={() => setAuthMode(authMode === 'user' ? 'admin' : 'user')} className="text-sm hover:underline">
                        {authMode === 'user' ? 'Switch to Admin Sign-in' : 'Switch to User Sign-in'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthScreen;
