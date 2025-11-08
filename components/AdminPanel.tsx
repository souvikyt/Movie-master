import React, { useState, useEffect, useMemo } from 'react';
import { Movie, Category, User } from '../types';
import { CloseIcon, DashboardIcon, MoviesIcon, StarIcon, CategoriesIcon, UserIcon } from '../constants';

// --- Category Form Modal ---
interface CategoryFormProps {
    category: Omit<Category, 'id' | 'movies'> | Omit<Category, 'movies'> | null;
    onSave: (category: Omit<Omit<Category, 'movies'>, 'id'> | Omit<Category, 'movies'>) => void;
    onCancel: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({ category, onSave, onCancel }) => {
    const [title, setTitle] = useState('');

    useEffect(() => {
        if (category) {
            setTitle(category.title);
        } else {
            setTitle('');
        }
    }, [category]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (category && 'id' in category) {
            onSave({ ...category, title });
        } else {
            onSave({ title });
        }
    };

    const isEditing = category && 'id' in category;

    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex justify-center items-center p-4">
            <div className="bg-gray-900 w-full max-w-md rounded-lg p-8 relative">
                <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Category' : 'Add New Category'}</h2>
                <button onClick={onCancel} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <CloseIcon className="h-6 w-6" />
                </button>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Category Title" required className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none focus:ring-2 focus:ring-red-600" />
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-red-600 rounded hover:bg-red-700">{isEditing ? 'Update Category' : 'Add Category'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// --- Movie Form Modal ---
interface MovieFormProps {
    movie: Omit<Movie, 'id'> | Movie | null;
    allCategories: Omit<Category, 'movies'>[];
    onSave: (movie: Omit<Movie, 'id'> | Movie) => void;
    onCancel: () => void;
}

const MovieForm: React.FC<MovieFormProps> = ({ movie, allCategories, onSave, onCancel }) => {
    const [formData, setFormData] = useState<Omit<Movie, 'id'>>({
        title: '', description: '', posterUrl: '', videoUrl: '', rating: 0, duration: '', genres: [],
    });

    useEffect(() => {
        if (movie && 'id' in movie) {
            setFormData(movie);
        } else {
             setFormData({ title: '', description: '', posterUrl: '', videoUrl: '', rating: 0, duration: '', genres: [] });
        }
    }, [movie]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const newValue = name === 'rating' ? parseFloat(value) : value;
        setFormData(prev => ({ ...prev, [name]: newValue }));
    };
    
    const handleGenreChange = (categoryTitle: string) => {
        setFormData(prev => {
            const newGenres = prev.genres.includes(categoryTitle)
                ? prev.genres.filter(g => g !== categoryTitle)
                : [...prev.genres, categoryTitle];
            return { ...prev, genres: newGenres };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(movie && 'id' in movie ? { ...formData, id: movie.id } : formData);
    };

    const isEditing = movie && 'id' in movie;

    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex justify-center items-center p-4">
            <div className="bg-gray-900 w-full max-w-2xl rounded-lg p-8 relative">
                <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Movie' : 'Add New Movie'}</h2>
                <button onClick={onCancel} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <CloseIcon className="h-6 w-6" />
                </button>
                <form onSubmit={handleSubmit} className="space-y-4 max-h-[80vh] overflow-y-auto pr-2">
                     <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" required className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none focus:ring-2 focus:ring-red-600" />
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" required className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none focus:ring-2 focus:ring-red-600 h-24" />
                    <input type="text" name="posterUrl" value={formData.posterUrl} onChange={handleChange} placeholder="Poster URL" required className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none focus:ring-2 focus:ring-red-600" />
                    <input type="text" name="videoUrl" value={formData.videoUrl} onChange={handleChange} placeholder="Video URL" required className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none focus:ring-2 focus:ring-red-600" />
                    <input type="number" name="rating" value={formData.rating} onChange={handleChange} placeholder="Rating (0.0 - 10.0)" step="0.1" min="0" max="10" required className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none focus:ring-2 focus:ring-red-600" />
                    <input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="Duration (e.g., 2h 15m)" required className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none focus:ring-2 focus:ring-red-600" />
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Categories</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 p-4 bg-gray-800 rounded-md max-h-40 overflow-y-auto">
                            {allCategories.map(cat => (
                                <label key={cat.id} className="flex items-center space-x-2 text-white cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.genres.includes(cat.title)}
                                        onChange={() => handleGenreChange(cat.title)}
                                        className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-red-600 focus:ring-red-500"
                                    />
                                    <span>{cat.title}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-red-600 rounded hover:bg-red-700">{isEditing ? 'Update Movie' : 'Add Movie'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Dashboard Components ---
const StatCard: React.FC<{ icon: React.ElementType, label: string, value: string | number, iconColorClass: string }> = ({ icon: Icon, label, value, iconColorClass }) => (
     <div className="bg-gray-800 p-6 rounded-lg flex items-center space-x-4">
        <div className={`p-3 rounded-full bg-gray-700 ${iconColorClass}`}>
            <Icon className="h-6 w-6 text-white"/>
        </div>
        <div>
            <p className="text-gray-400 text-sm">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
);

const DoughnutChart: React.FC<{ data: Record<string, number> }> = ({ data }) => {
    const colors = ['#EF4444', '#3B82F6', '#22C55E', '#EAB308', '#8B5CF6', '#EC4899'];
    const total = Object.values(data).reduce((acc, val) => acc + val, 0);
    if (total === 0) return <p className="text-gray-400 text-center py-8">No data available for chart.</p>;

    let cumulativePercent = 0;
    const segments = Object.entries(data).map(([label, value], i) => {
        const percent = value / total;
        const dashArray = 2 * Math.PI * 40;
        const dashOffset = dashArray * (1 - cumulativePercent);
        cumulativePercent += percent;
        return {
            label,
            value,
            percent,
            color: colors[i % colors.length],
            dashArray,
            dashOffset
        };
    });

    return (
         <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-48 h-48">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#4B5563" strokeWidth="15" />
                    {segments.map(segment => (
                         <circle key={segment.label} cx="50" cy="50" r="40" fill="transparent"
                            stroke={segment.color}
                            strokeWidth="15"
                            strokeDasharray={segment.dashArray}
                            strokeDashoffset={segment.dashOffset}
                         />
                    ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold">{total}</span>
                    <span className="text-sm text-gray-400">Movies</span>
                </div>
            </div>
            <div className="w-full md:w-auto">
                <ul className="space-y-2">
                    {segments.map(segment => (
                        <li key={segment.label} className="flex items-center space-x-3 text-sm">
                            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: segment.color }}></span>
                            <span className="font-semibold">{segment.label}</span>
                            <span className="text-gray-400">({segment.value})</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const DashboardView: React.FC<{ movies: Movie[]; categories: Omit<Category, 'movies'>[] }> = ({ movies, categories }) => {
    const stats = useMemo(() => {
        const totalMovies = movies.length;
        const totalCategories = categories.length;
        const averageRating = totalMovies > 0 ? movies.reduce((acc, movie) => acc + movie.rating, 0) / totalMovies : 0;
        const genres = movies.flatMap(movie => movie.genres);
        const genreCounts = genres.reduce((acc, genre) => {
            acc[genre] = (acc[genre] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return { totalMovies, totalCategories, averageRating, genreCounts, recentMovies: movies.slice(0, 5) };
    }, [movies, categories]);

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <StatCard icon={MoviesIcon} label="Total Movies" value={stats.totalMovies} iconColorClass="bg-red-500" />
                 <StatCard icon={StarIcon} label="Average Rating" value={stats.averageRating.toFixed(2)} iconColorClass="bg-yellow-500" />
                 <StatCard icon={CategoriesIcon} label="Total Categories" value={stats.totalCategories} iconColorClass="bg-blue-500" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                 <div className="lg:col-span-2 bg-gray-800 p-6 rounded-lg">
                    <h3 className="font-bold text-lg mb-4">Recently Added Movies</h3>
                    <ul className="space-y-3">
                        {stats.recentMovies.map(movie => (
                            <li key={movie.id} className="flex items-center space-x-3">
                                <img src={movie.posterUrl} alt={movie.title} className="h-16 w-11 rounded object-cover flex-shrink-0" />
                                <div>
                                    <p className="font-semibold">{movie.title}</p>
                                    <p className="text-xs text-gray-400">{movie.genres.join(', ')}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="lg:col-span-3 bg-gray-800 p-6 rounded-lg">
                    <h3 className="font-bold text-lg mb-4">Category Distribution</h3>
                    <DoughnutChart data={stats.genreCounts} />
                </div>
            </div>
        </div>
    );
};

// --- Movie Management Table View ---
interface MovieManagementViewProps {
    movies: Movie[];
    allCategories: Omit<Category, 'movies'>[];
    onAddMovie: (movie: Omit<Movie, 'id'>) => void;
    onUpdateMovie: (movie: Movie) => void;
    onDeleteMovie: (movieId: number) => void;
}
const MovieManagementView: React.FC<MovieManagementViewProps> = ({ movies, allCategories, onAddMovie, onUpdateMovie, onDeleteMovie }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

    const handleEditClick = (movie: Movie) => { setEditingMovie(movie); setIsFormOpen(true); };
    const handleAddClick = () => { setEditingMovie(null); setIsFormOpen(true); };
    const handleFormSave = (movie: Omit<Movie, 'id'> | Movie) => {
        if ('id' in movie) onUpdateMovie(movie); else onAddMovie(movie);
        setIsFormOpen(false); setEditingMovie(null);
    };
    const handleFormCancel = () => { setIsFormOpen(false); setEditingMovie(null); }
    const handleDeleteClick = (movieId: number) => { if(window.confirm('Are you sure you want to delete this movie?')) onDeleteMovie(movieId); }

    return (
        <div>
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Manage Movies</h3>
                <button onClick={handleAddClick} className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 font-semibold">Add New Movie</button>
            </div>
             <div className="bg-gray-800 rounded-lg overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-gray-700">
                        <tr>
                            <th className="p-4">Poster</th><th className="p-4">Title</th><th className="p-4">Rating</th><th className="p-4 hidden sm:table-cell">Categories</th><th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {movies.map(movie => (
                            <tr key={movie.id} className="border-b border-gray-700 last:border-b-0 hover:bg-gray-700/50">
                                <td className="p-2"><img src={movie.posterUrl} alt={movie.title} className="h-20 w-auto rounded object-cover" /></td>
                                <td className="p-4 font-semibold">{movie.title}</td>
                                <td className="p-4">{movie.rating.toFixed(1)}</td>
                                <td className="p-4 hidden sm:table-cell text-xs">{movie.genres.join(', ')}</td>
                                <td className="p-4">
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleEditClick(movie)} className="px-3 py-1 bg-blue-600 rounded text-sm hover:bg-blue-700">Edit</button>
                                        <button onClick={() => handleDeleteClick(movie.id)} className="px-3 py-1 bg-red-600 rounded text-sm hover:bg-red-700">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isFormOpen && <MovieForm movie={editingMovie} allCategories={allCategories} onSave={handleFormSave} onCancel={handleFormCancel} />}
        </div>
    );
};

// --- Category Management View ---
const CategoryManagementView: React.FC<Pick<AdminPanelProps, 'categories' | 'onAddCategory' | 'onUpdateCategory' | 'onDeleteCategory'>> = ({ categories, onAddCategory, onUpdateCategory, onDeleteCategory }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Omit<Category, 'movies'> | null>(null);

    const handleEditClick = (category: Omit<Category, 'movies'>) => { setEditingCategory(category); setIsFormOpen(true); };
    const handleAddClick = () => { setEditingCategory(null); setIsFormOpen(true); };
    const handleFormSave = (category: Omit<Omit<Category, 'movies'>, 'id'> | Omit<Category, 'movies'>) => {
        if ('id' in category) onUpdateCategory(category); else onAddCategory(category);
        setIsFormOpen(false); setEditingCategory(null);
    };
    const handleFormCancel = () => { setIsFormOpen(false); setEditingCategory(null); };
    const handleDeleteClick = (categoryId: number) => { if (window.confirm('Are you sure? This will remove the category from all movies.')) onDeleteCategory(categoryId); };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Manage Categories</h3>
                <button onClick={handleAddClick} className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 font-semibold">Add New Category</button>
            </div>
            <div className="bg-gray-800 rounded-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-700"><tr><th className="p-4">ID</th><th className="p-4">Title</th><th className="p-4">Actions</th></tr></thead>
                    <tbody>
                        {categories.map(cat => (
                            <tr key={cat.id} className="border-b border-gray-700 last:border-b-0 hover:bg-gray-700/50">
                                <td className="p-4 text-gray-400">{cat.id}</td>
                                <td className="p-4 font-semibold">{cat.title}</td>
                                <td className="p-4">
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleEditClick(cat)} className="px-3 py-1 bg-blue-600 rounded text-sm hover:bg-blue-700">Edit</button>
                                        <button onClick={() => handleDeleteClick(cat.id)} className="px-3 py-1 bg-red-600 rounded text-sm hover:bg-red-700">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isFormOpen && <CategoryForm category={editingCategory} onSave={handleFormSave} onCancel={handleFormCancel} />}
        </div>
    );
};

// --- User Management View ---
const UserManagementView: React.FC<Pick<AdminPanelProps, 'users' | 'onDeleteUser'>> = ({ users, onDeleteUser }) => {
    const handleDeleteClick = (userId: number) => {
        if(window.confirm('Are you sure you want to delete this user?')) onDeleteUser(userId);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Manage Users</h3>
            </div>
            <div className="bg-gray-800 rounded-lg overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-gray-700">
                        <tr>
                            <th className="p-4">Avatar</th><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-b border-gray-700 last:border-b-0 hover:bg-gray-700/50">
                                <td className="p-2"><img src={user.profilePictureUrl} alt={user.name} className="h-12 w-12 rounded-full object-cover" /></td>
                                <td className="p-4 font-semibold">{user.name}</td>
                                <td className="p-4 text-gray-300">{user.email}</td>
                                <td className="p-4">
                                    <button onClick={() => handleDeleteClick(user.id)} className="px-3 py-1 bg-red-600 rounded text-sm hover:bg-red-700">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// --- Main Admin Panel Component ---
interface AdminPanelProps {
    movies: Movie[]; 
    categories: Omit<Category, 'movies'>[];
    users: User[];
    onLogout: () => void; 
    onAddMovie: (movie: Omit<Movie, 'id'>) => void; 
    onUpdateMovie: (movie: Movie) => void; 
    onDeleteMovie: (movieId: number) => void;
    onAddCategory: (category: Omit<Omit<Category, 'movies'>, 'id'>) => void;
    onUpdateCategory: (category: Omit<Category, 'movies'>) => void;
    onDeleteCategory: (categoryId: number) => void;
    onDeleteUser: (userId: number) => void;
}

type AdminView = 'dashboard' | 'movies' | 'categories' | 'users';

const AdminPanel: React.FC<AdminPanelProps> = (props) => {
    const [activeView, setActiveView] = useState<AdminView>('dashboard');

    return (
        <div className="min-h-screen bg-gray-900 text-white flex">
            <aside className="w-64 bg-gray-800 p-6 flex flex-col flex-shrink-0">
                <h1 className="text-2xl font-bold text-red-600 mb-10">Movie Master</h1>
                <nav className="flex flex-col space-y-2">
                    <button onClick={() => setActiveView('dashboard')} className={`flex items-center space-x-3 p-3 rounded-lg font-semibold w-full text-left ${activeView === 'dashboard' ? 'bg-red-600' : 'hover:bg-gray-700'}`}>
                        <DashboardIcon className="h-5 w-5" /><span>Dashboard</span>
                    </button>
                    <button onClick={() => setActiveView('movies')} className={`flex items-center space-x-3 p-3 rounded-lg font-semibold w-full text-left ${activeView === 'movies' ? 'bg-red-600' : 'hover:bg-gray-700'}`}>
                        <MoviesIcon className="h-5 w-5" /><span>Movies</span>
                    </button>
                    <button onClick={() => setActiveView('categories')} className={`flex items-center space-x-3 p-3 rounded-lg font-semibold w-full text-left ${activeView === 'categories' ? 'bg-red-600' : 'hover:bg-gray-700'}`}>
                        <CategoriesIcon className="h-5 w-5" /><span>Categories</span>
                    </button>
                    <button onClick={() => setActiveView('users')} className={`flex items-center space-x-3 p-3 rounded-lg font-semibold w-full text-left ${activeView === 'users' ? 'bg-red-600' : 'hover:bg-gray-700'}`}>
                        <UserIcon className="h-5 w-5" /><span>Users</span>
                    </button>
                </nav>
                <button onClick={props.onLogout} className="mt-auto p-3 bg-gray-700 rounded hover:bg-gray-600 font-semibold w-full">Logout</button>
            </aside>

            <div className="flex-1 p-8 overflow-y-auto">
                 <header className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold capitalize">{activeView}</h2>
                </header>
                <main>
                    {activeView === 'dashboard' && <DashboardView movies={props.movies} categories={props.categories} />}
                    {activeView === 'movies' && <MovieManagementView movies={props.movies} allCategories={props.categories} onAddMovie={props.onAddMovie} onUpdateMovie={props.onUpdateMovie} onDeleteMovie={props.onDeleteMovie} />}
                    {activeView === 'categories' && <CategoryManagementView categories={props.categories} onAddCategory={props.onAddCategory} onUpdateCategory={props.onUpdateCategory} onDeleteCategory={props.onDeleteCategory} />}
                    {activeView === 'users' && <UserManagementView users={props.users} onDeleteUser={props.onDeleteUser} />}
                </main>
            </div>
        </div>
    );
};

export default AdminPanel;
