import React, { useState, useEffect, useCallback } from 'react';
import { Movie, User, Category, ToastMessage } from './types';
import { MOCK_USERS, MOCK_MOVIES, MOCK_CATEGORIES } from './constants';
import AuthScreen from './components/AuthScreen';
import MainInterface from './components/MainInterface';
import VideoPlayer from './components/VideoPlayer';
import AdminPanel from './components/AdminPanel';
import { CheckCircleIcon, InfoCircleIcon } from './constants';

type AuthStatus = 'loggedOut' | 'userLoggedIn' | 'adminLoggedIn';

const SplashScreen: React.FC = () => (
    <div className="fixed inset-0 bg-black z-[100] flex justify-center items-center">
        <h1 className="text-5xl md:text-7xl font-black text-red-600 animate-pulse">Movie Master</h1>
    </div>
);

const Toast: React.FC<{ toast: ToastMessage; onDismiss: () => void }> = ({ toast, onDismiss }) => {
    useEffect(() => {
        const timer = setTimeout(onDismiss, 3000);
        return () => clearTimeout(timer);
    }, [onDismiss]);

    const toastStyles = {
        success: "bg-green-600 text-white",
        info: "bg-gray-700 text-white"
    }
    
    const Icon = toast.type === 'success' ? CheckCircleIcon : InfoCircleIcon;

    return (
        <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-3 px-6 py-3 rounded-full shadow-lg z-50 animate-fade-in-up ${toastStyles[toast.type]}`}>
            <Icon className="h-6 w-6" />
            <span>{toast.message}</span>
        </div>
    );
};


const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [authStatus, setAuthStatus] = useState<AuthStatus>('loggedOut');
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [allUsers, setAllUsers] = useState<User[]>(MOCK_USERS);
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const [movies, setMovies] = useState<Movie[]>(MOCK_MOVIES);
    const [categories, setCategories] = useState<Omit<Category, 'movies'>[]>(MOCK_CATEGORIES);
    const [myList, setMyList] = useState<Movie[]>([]);
    const [downloads, setDownloads] = useState<Movie[]>([]);
    const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
    const [toastMessage, setToastMessage] = useState<ToastMessage | null>(null);


    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000); // Simulate loading time
        return () => clearTimeout(timer);
    }, []);
    
    const showToast = (message: string, type: 'success' | 'info') => {
        setToastMessage({ message, type });
    };

    const handleLogin = () => {
        setCurrentUser(MOCK_USERS[0]);
        setAuthStatus('userLoggedIn');
    };

    const handleAdminLogin = () => {
        setCurrentUser(MOCK_USERS[0]); // Can be a separate admin user in a real app
        setAuthStatus('adminLoggedIn');
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setAuthStatus('loggedOut');
    };

    const addMovie = (movie: Omit<Movie, 'id'>) => {
        setMovies(prevMovies => {
            const newMovie: Movie = {
                ...movie,
                id: Math.max(...prevMovies.map(m => m.id), 0) + 1,
            };
            return [newMovie, ...prevMovies];
        });
    };

    const updateMovie = (updatedMovie: Movie) => {
        setMovies(prevMovies =>
            prevMovies.map(movie =>
                movie.id === updatedMovie.id ? updatedMovie : movie
            )
        );
    };

    const deleteMovie = (movieId: number) => {
        setMovies(prevMovies => prevMovies.filter(movie => movie.id !== movieId));
    };

    const addCategory = (category: Omit<Omit<Category, 'movies'>, 'id'>) => {
        setCategories(prev => {
            const newCategory: Omit<Category, 'movies'> = {
                ...category,
                id: Math.max(...prev.map(c => c.id), 0) + 1,
            };
            return [newCategory, ...prev];
        });
    };

    const updateCategory = (updatedCategory: Omit<Category, 'movies'>) => {
        setCategories(prev =>
            prev.map(c => (c.id === updatedCategory.id ? updatedCategory : c))
        );
    };

    const deleteCategory = (categoryId: number) => {
        setCategories(prev => prev.filter(c => c.id !== categoryId));
        setMovies(prevMovies =>
            prevMovies.map(movie => ({
                ...movie,
                genres: movie.genres.filter(
                    genre => genre !== categories.find(c => c.id === categoryId)?.title
                ),
            }))
        );
    };

    const deleteUser = (userId: number) => {
        if (userId === currentUser?.id) {
            showToast("Cannot delete the current user.", 'info');
            return;
        }
        setAllUsers(prev => prev.filter(u => u.id !== userId));
    };

    const toggleMyList = useCallback((movie: Movie) => {
        setMyList(prevList => {
            const isMovieInList = prevList.some(item => item.id === movie.id);
            if (isMovieInList) {
                showToast(`${movie.title} removed from My List`, 'info');
                return prevList.filter(item => item.id !== movie.id);
            } else {
                showToast(`${movie.title} added to My List`, 'success');
                return [...prevList, movie];
            }
        });
    }, []);

    const toggleDownload = useCallback((movie: Movie) => {
        setDownloads(prevList => {
            const isMovieInList = prevList.some(item => item.id === movie.id);
            if (isMovieInList) {
                showToast(`${movie.title} removed from Downloads`, 'info');
                return prevList.filter(item => item.id !== movie.id);
            } else {
                showToast(`Downloading ${movie.title}...`, 'success');
                return [...prevList, movie];
            }
        });
    }, []);

    const playMovie = useCallback((movie: Movie) => {
        setPlayingMovie(movie);
    }, []);

    const stopMovie = useCallback(() => {
        setPlayingMovie(null);
    }, []);
    
    const handleNotifyMe = useCallback((movie: Movie) => {
        showToast(`We'll notify you when ${movie.title} is available!`, 'info');
    }, []);

    const appClassName = `${theme === 'dark' ? 'dark bg-black text-white' : 'bg-gray-100 text-black'} min-h-screen transition-colors duration-300`;

    if (isLoading) {
        return <SplashScreen />;
    }

    const renderContent = () => {
        switch (authStatus) {
            case 'userLoggedIn':
                return currentUser && (
                    <MainInterface
                        user={currentUser}
                        movies={movies}
                        categories={categories}
                        myList={myList}
                        downloads={downloads}
                        toggleMyList={toggleMyList}
                        toggleDownload={toggleDownload}
                        playMovie={playMovie}
                        onNotifyMe={handleNotifyMe}
                        onLogout={handleLogout}
                        theme={theme}
                        setTheme={setTheme}
                    />
                );
            case 'adminLoggedIn':
                return (
                    <AdminPanel
                        movies={movies}
                        categories={categories}
                        users={allUsers}
                        onLogout={handleLogout}
                        onAddMovie={addMovie}
                        onUpdateMovie={updateMovie}
                        onDeleteMovie={deleteMovie}
                        onAddCategory={addCategory}
                        onUpdateCategory={updateCategory}
                        onDeleteCategory={deleteCategory}
                        onDeleteUser={deleteUser}
                    />
                );
            case 'loggedOut':
            default:
                return <AuthScreen onLogin={handleLogin} onAdminLogin={handleAdminLogin} />;
        }
    }

    return (
        <div className={appClassName}>
            {renderContent()}
            {playingMovie && (
                <VideoPlayer movie={playingMovie} onClose={stopMovie} />
            )}
            {toastMessage && <Toast toast={toastMessage} onDismiss={() => setToastMessage(null)} />}
        </div>
    );
};

export default App;