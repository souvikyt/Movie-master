import React, { useState, useMemo, useEffect, useRef, RefObject, useCallback } from 'react';
import { Movie, User, Category } from '../types';
import MovieCard from './MovieCard';
import { PlayIcon, PlusIcon, CheckIcon, InfoIcon, SearchIcon, ChevronDownIcon, CloseIcon, ChevronLeftIcon, ChevronRightIcon, StarIcon, HomeIcon, HomeSolidIcon, SearchSolidIcon, DownloadIcon, DownloadSolidIcon, UserIcon, UserSolidIcon } from '../constants';

type View = 
  | { type: 'home' }
  | { type: 'search' }
  | { type: 'mylist' }
  | { type: 'downloads' }
  | { type: 'profile' }
  | { type: 'movieDetail', movieId: number };

// Custom hook to handle clicks outside a specified element
function useOnClickOutside<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T>,
  handler: (event: MouseEvent | TouchEvent) => void
): void {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
}


// Header Component
interface HeaderProps {
    user: User;
    activeViewType: View['type'];
    setActiveView: (view: View) => void;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, activeViewType, setActiveView, onLogout }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileMenuRef = useRef<HTMLDivElement>(null);

    useOnClickOutside(profileMenuRef, () => setProfileOpen(false));

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems: { id: 'home' | 'mylist'; label: string }[] = [
        { id: 'home', label: 'Home' },
        { id: 'mylist', label: 'My List' },
    ];

    return (
        <header className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${isScrolled ? 'bg-black/90' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                <div className="flex items-center space-x-8">
                    <h1 className="text-2xl font-black text-red-600">Movie Master</h1>
                    <nav className="hidden md:flex items-center space-x-6">
                        {navItems.map(item => (
                            <button key={item.id} onClick={() => setActiveView({ type: item.id })} className={`text-sm font-semibold transition-colors duration-200 ${activeViewType === item.id ? 'text-white' : 'text-gray-400 hover:text-gray-200'}`}>
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </div>
                <div className="flex items-center space-x-4">
                    <button onClick={() => setActiveView({ type: 'search' })} className="text-white hover:text-gray-300">
                        <SearchIcon className="h-6 w-6" />
                    </button>
                    <div className="relative" ref={profileMenuRef}>
                        <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center space-x-2">
                            <img src={user.profilePictureUrl} alt="Profile" className="h-8 w-8 rounded" />
                            <ChevronDownIcon className={`h-5 w-5 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {profileOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-black/90 border border-gray-700 rounded-md shadow-lg py-1">
                                <button onClick={() => { setActiveView({ type: 'profile' }); setProfileOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">Profile & Settings</button>
                                <button onClick={() => { onLogout(); setProfileOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">Sign out</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

interface MovieDetailPageProps {
    movie: Movie;
    isInMyList: boolean;
    isInDownloads: boolean;
    onPlay: (movie: Movie) => void;
    onToggleMyList: (movie: Movie) => void;
    onToggleDownload: (movie: Movie) => void;
    onNavigateBack: () => void;
}

// Movie Details Page
const MovieDetailPage: React.FC<MovieDetailPageProps> = ({ movie, isInMyList, isInDownloads, onPlay, onToggleMyList, onToggleDownload, onNavigateBack }) => (
    <div className="min-h-screen -mt-16 animate-fade-in">
        <div className="relative h-[56.25vw] min-h-[400px] max-h-[800px]">
             <img src={movie.posterUrl.replace('/400/600', '/1600/900')} alt={movie.title} className="absolute top-0 left-0 w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
             <button onClick={onNavigateBack} className="absolute top-20 left-4 sm:left-6 lg:left-8 flex items-center px-3 py-1 bg-black/50 rounded-full text-white font-semibold hover:bg-black/80 z-10">
                <ChevronLeftIcon className="h-6 w-6 mr-1" /> Back
             </button>
             <div className="absolute bottom-0 left-0 right-0 p-4 md:p-12">
                 <h2 className="text-3xl md:text-6xl font-black text-white drop-shadow-lg">{movie.title}</h2>
                 <div className="flex items-center space-x-4 mt-6">
                    <button onClick={() => onPlay(movie)} className="flex items-center justify-center px-6 py-2 bg-white text-black rounded font-semibold hover:bg-gray-200 transition-colors text-lg">
                        <PlayIcon className="h-7 w-7 mr-2" /> Play
                    </button>
                    <button onClick={() => onToggleMyList(movie)} className="flex items-center justify-center h-12 w-12 border-2 border-gray-400 rounded-full text-white hover:border-white transition-colors" title={isInMyList ? 'Remove from My List' : 'Add to My List'}>
                       {isInMyList ? <CheckIcon className="h-7 w-7" /> : <PlusIcon className="h-7 w-7" />}
                    </button>
                     <button onClick={() => onToggleDownload(movie)} className="flex items-center justify-center h-12 w-12 border-2 border-gray-400 rounded-full text-white hover:border-white transition-colors" title={isInDownloads ? 'Remove from Downloads' : 'Download'}>
                       {isInDownloads ? <CheckIcon className="h-7 w-7" /> : <DownloadIcon className="h-7 w-7" />}
                    </button>
                </div>
             </div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
             <div className="max-w-4xl mx-auto">
                 <div className="flex space-x-4 items-baseline">
                    <div className="flex items-center space-x-1">
                        <StarIcon className="h-5 w-5 text-yellow-400"/>
                        <span className="text-white font-bold text-lg">{movie.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-gray-400">{movie.duration}</span>
                </div>
                <p className="mt-4 text-gray-300 text-lg">{movie.description}</p>
                 <p className="mt-4 text-gray-400">
                    <span className="text-gray-500">Genres: </span>{movie.genres.join(', ')}
                </p>
             </div>
        </div>
    </div>
);


// Hero Carousel Component
const HeroCarousel: React.FC<{ movies: Movie[], onPlay: (movie: Movie) => void, onShowDetails: (movie: Movie) => void }> = ({ movies, onPlay, onShowDetails }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (movies.length === 0) return;
        const interval = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % movies.length);
        }, 7000); // Change slide every 7 seconds
        return () => clearInterval(interval);
    }, [movies.length]);
    
    if (movies.length === 0) return null;

    const currentMovie = movies[currentIndex];

    return (
        <div className="relative h-[56.25vw] min-h-[400px] max-h-[800px] -mt-16">
            {movies.map((movie, index) => (
                 <img 
                    key={movie.id}
                    src={movie.posterUrl.replace('/400/600', '/1600/900')} 
                    alt={movie.title} 
                    className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`} 
                />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-4 md:p-12 w-full md:w-1/2 lg:w-1/3">
                 <div className="transition-all duration-500" key={currentMovie.id}>
                     <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg animate-fade-in-up">{currentMovie.title}</h2>
                    <p className="text-sm md:text-base text-white mt-4 line-clamp-3 drop-shadow-md animate-fade-in-up" style={{ animationDelay: '200ms' }}>{currentMovie.description}</p>
                    <div className="flex space-x-4 mt-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                        <button onClick={() => onPlay(currentMovie)} className="flex items-center justify-center px-6 py-2 bg-white text-black rounded font-semibold hover:bg-gray-200 transition-colors text-lg">
                            <PlayIcon className="h-7 w-7 mr-2" /> Play
                        </button>
                        <button onClick={() => onShowDetails(currentMovie)} className="flex items-center justify-center px-6 py-2 bg-gray-500 bg-opacity-70 text-white rounded font-semibold hover:bg-gray-600 hover:bg-opacity-70 transition-colors text-lg">
                            <InfoIcon className="h-7 w-7 mr-2" /> More Info
                        </button>
                    </div>
                </div>
            </div>
             <div className="absolute bottom-4 right-4 flex space-x-2">
                {movies.map((_, index) => (
                    <button key={index} onClick={() => setCurrentIndex(index)} className={`h-2 w-2 rounded-full transition-colors ${index === currentIndex ? 'bg-white' : 'bg-white/50'}`}></button>
                ))}
            </div>
        </div>
    )
}

// New Movie Carousel with Navigation
const MovieCarousel: React.FC<Omit<MainInterfaceProps, 'user' | 'onLogout' | 'theme' | 'setTheme' | 'categories'> & { title: string; showMovieDetails: (movie: Movie) => void; }> = ({ title, movies, ...props }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScrollability = useCallback(() => {
        const el = scrollRef.current;
        if (el) {
            setCanScrollLeft(el.scrollLeft > 0);
            setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1); // -1 for precision
        }
    }, []);

    useEffect(() => {
        const el = scrollRef.current;
        if (el) {
            checkScrollability();
            el.addEventListener('scroll', checkScrollability);
            window.addEventListener('resize', checkScrollability);
            return () => {
                el.removeEventListener('scroll', checkScrollability);
                window.removeEventListener('resize', checkScrollability);
            };
        }
    }, [checkScrollability]);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = scrollRef.current.clientWidth * 0.8;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="px-4 sm:px-6 lg:px-8 group">
            <h3 className="text-xl font-bold mb-4">{title}</h3>
            <div className="relative">
                <div ref={scrollRef} className="flex overflow-x-auto space-x-4 -mx-4 px-4 pb-4 scrollbar-hide">
                    {movies.map(movie => 
                        <MovieCard 
                            key={movie.id} 
                            movie={movie} 
                            onPlay={props.playMovie} 
                            onToggleMyList={props.toggleMyList}
                            onToggleDownload={props.toggleDownload}
                            onShowDetails={props.showMovieDetails} 
                            isInMyList={props.myList.some(m => m.id === movie.id)} 
                            isInDownloads={props.downloads.some(m => m.id === movie.id)}
                            onNotifyMe={props.onNotifyMe}
                        />
                    )}
                </div>
                {canScrollLeft && (
                     <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-12 bg-gradient-to-r from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20 hidden md:flex items-center justify-center">
                        <ChevronLeftIcon className="h-8 w-8 text-white"/>
                    </button>
                )}
                {canScrollRight && (
                    <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 h-full w-12 bg-gradient-to-l from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20 hidden md:flex items-center justify-center">
                        <ChevronRightIcon className="h-8 w-8 text-white"/>
                    </button>
                )}
            </div>
        </div>
    );
};


const Footer = () => (
    <footer className="border-t border-gray-800 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-500 text-sm text-center">
            <p>&copy; {new Date().getFullYear()} Movie Master. All Rights Reserved.</p>
            <div className="flex justify-center space-x-4 mt-4">
                <a href="#" className="hover:text-white">Terms of Use</a>
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Contact Us</a>
            </div>
        </div>
    </footer>
);

const CarouselSkeleton = () => (
    <div className="px-4 sm:px-6 lg:px-8">
        <div className="h-6 w-1/4 bg-gray-800 rounded mb-4"></div>
        <div className="flex space-x-4">
            {[...Array(5)].map((_, i) => (
                <div key={i} className="w-40 md:w-60 aspect-[16/9] flex-shrink-0 bg-gray-800 rounded-md animate-pulse"></div>
            ))}
        </div>
    </div>
);

const HeroSkeleton = () => <div className="relative h-[56.25vw] min-h-[400px] max-h-[800px] -mt-16 bg-gray-900 animate-pulse"></div>;

// Bottom Navigation Bar
const BottomNavBar: React.FC<{ activeViewType: View['type']; setActiveView: (view: View) => void }> = ({ activeViewType, setActiveView }) => {
    const navItems = [
        { id: 'home', label: 'Home', icon: HomeIcon, activeIcon: HomeSolidIcon },
        { id: 'search', label: 'Search', icon: SearchIcon, activeIcon: SearchSolidIcon },
        { id: 'downloads', label: 'Downloads', icon: DownloadIcon, activeIcon: DownloadSolidIcon },
        { id: 'profile', label: 'Profile', icon: UserIcon, activeIcon: UserSolidIcon },
    ];

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-sm border-t border-gray-800 z-40">
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => {
                    const isActive = activeViewType === item.id;
                    const Icon = isActive ? item.activeIcon : item.icon;
                    return (
                        <button key={item.id} onClick={() => setActiveView({ type: item.id as 'home' | 'search' | 'downloads' | 'profile' })} className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                            <Icon className="h-6 w-6" />
                            <span className="text-xs mt-1">{item.label}</span>
                        </button>
                    )
                })}
            </div>
        </nav>
    );
};

// --- Main Interface Component ---
interface MainInterfaceProps {
    user: User;
    movies: Movie[];
    categories: Omit<Category, 'movies'>[];
    myList: Movie[];
    downloads: Movie[];
    toggleMyList: (movie: Movie) => void;
    toggleDownload: (movie: Movie) => void;
    playMovie: (movie: Movie) => void;
    onNotifyMe: (movie: Movie) => void;
    onLogout: () => void;
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
}

const MainInterface: React.FC<MainInterfaceProps> = ({ user, movies, categories, myList, downloads, toggleMyList, toggleDownload, playMovie, onNotifyMe, onLogout, theme, setTheme }) => {
    const [activeView, setActiveView] = useState<View>({ type: 'home' });
    const [searchQuery, setSearchQuery] = useState('');
    const [isDataLoading, setIsDataLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsDataLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);
    
    const featuredMovies = useMemo(() => movies.filter(m => m.genres.includes('Trending Now')).slice(0, 4), [movies]);

    const filteredMovies = useMemo(() => {
        if (!searchQuery) return [];
        return movies.filter(movie =>
            movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            movie.genres.some(genre => genre.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }, [searchQuery, movies]);
    
    const displayCategories: Category[] = useMemo(() => {
        let cats: Category[] = categories.map(cat => ({
            ...cat,
            movies: movies.filter(m => m.genres.includes(cat.title))
        }));
         if (myList.length > 0) {
             const myListCategory = { id: 99, title: "My List", movies: myList };
             cats = cats.filter(c => c.title !== "My List"); // Remove existing if any
             cats.splice(1, 0, myListCategory);
        }
        return cats;
    }, [movies, myList, categories]);
    
    const showMovieDetails = (movie: Movie) => setActiveView({ type: 'movieDetail', movieId: movie.id });

    const renderView = () => {
        switch (activeView.type) {
            case 'home':
                if (isDataLoading) {
                    return ( <> <HeroSkeleton /> <div className="py-8 space-y-12"> <CarouselSkeleton /> <CarouselSkeleton /> </div> </> );
                }
                return (
                    <>
                        <HeroCarousel movies={featuredMovies} onPlay={playMovie} onShowDetails={showMovieDetails} />
                        <div className="py-8 space-y-12">
                            {displayCategories.map(category => (
                                <MovieCarousel
                                    key={category.id}
                                    title={category.title}
                                    movies={category.movies}
                                    myList={myList}
                                    downloads={downloads}
                                    toggleMyList={toggleMyList}
                                    toggleDownload={toggleDownload}
                                    playMovie={playMovie}
                                    onNotifyMe={onNotifyMe}
                                    showMovieDetails={showMovieDetails}
                                />
                            ))}
                        </div>
                    </>
                );
            case 'movieDetail':
                const movie = movies.find(m => m.id === activeView.movieId);
                if (!movie) { setActiveView({ type: 'home' }); return null; }
                return <MovieDetailPage movie={movie} onPlay={playMovie} onToggleMyList={toggleMyList} onToggleDownload={toggleDownload} onNavigateBack={() => setActiveView({type: 'home'})} isInMyList={myList.some(m => m.id === movie.id)} isInDownloads={downloads.some(m => m.id === movie.id)} />;

            case 'search':
                return (
                    <div className="pt-24 px-4 sm:px-6 lg:px-8">
                         <input type="text" placeholder="Search by title or genre" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full max-w-lg mx-auto block px-4 py-3 bg-gray-800 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 mb-8" />
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                            {filteredMovies.map(movie => <MovieCard key={movie.id} movie={movie} isVertical={true} onPlay={playMovie} onToggleMyList={toggleMyList} onToggleDownload={toggleDownload} onShowDetails={showMovieDetails} isInMyList={myList.some(m => m.id === movie.id)} isInDownloads={downloads.some(m => m.id === movie.id)} onNotifyMe={onNotifyMe}/>)}
                        </div>
                         {searchQuery && filteredMovies.length === 0 && ( <p className="text-center text-gray-400 mt-8">No results found for "{searchQuery}".</p> )}
                    </div>
                );
            case 'mylist':
                 return (
                    <div className="pt-24 px-4 sm:px-6 lg:px-8">
                         <h2 className="text-3xl font-bold mb-8">My List</h2>
                         {myList.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                                {myList.map(movie => <MovieCard key={movie.id} movie={movie} isVertical={true} onPlay={playMovie} onToggleMyList={toggleMyList} onToggleDownload={toggleDownload} onShowDetails={showMovieDetails} isInMyList={true} isInDownloads={downloads.some(m => m.id === movie.id)} onNotifyMe={onNotifyMe} />)}
                            </div>
                         ) : (
                            <div className="text-center py-16">
                                <h3 className="text-2xl font-bold">Your list is empty</h3>
                                <p className="text-gray-400 mt-2">Add shows and movies to your list to watch them later.</p>
                            </div>
                         )}
                    </div>
                );
            case 'downloads':
                 return (
                    <div className="pt-24 px-4 sm:px-6 lg:px-8">
                         <h2 className="text-3xl font-bold mb-8">Downloads</h2>
                         {downloads.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                                {downloads.map(movie => <MovieCard key={movie.id} movie={movie} isVertical={true} onPlay={playMovie} onToggleMyList={toggleMyList} onToggleDownload={toggleDownload} onShowDetails={showMovieDetails} isInMyList={myList.some(m => m.id === movie.id)} isInDownloads={true} onNotifyMe={onNotifyMe} />)}
                            </div>
                         ) : (
                            <div className="text-center py-16">
                                <h3 className="text-2xl font-bold">No downloads yet</h3>
                                <p className="text-gray-400 mt-2">Movies you download will appear here.</p>
                            </div>
                         )}
                    </div>
                );
            case 'profile':
                return (
                    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold mb-8">Profile & Settings</h2>
                        <div className="bg-gray-900 p-6 rounded-lg space-y-6">
                            <div className="flex items-center space-x-4">
                                <img src={user.profilePictureUrl} alt={user.name} className="h-20 w-20 rounded" />
                                <div> <h3 className="text-xl font-semibold">{user.name}</h3> <p className="text-gray-400">{user.email}</p> </div>
                            </div>
                            <div className="border-t border-gray-700"></div>
                            <div>
                                <h4 className="text-lg font-semibold mb-2">Settings</h4>
                                <div className="flex justify-between items-center">
                                    <label htmlFor="theme-toggle" className="text-gray-300">Theme</label>
                                    <div className="flex items-center space-x-2 p-1 bg-gray-800 rounded-full">
                                        <button onClick={() => setTheme('light')} className={`px-3 py-1 text-sm rounded-full ${theme === 'light' ? 'bg-white text-black' : 'text-white'}`}>Light</button>
                                        <button onClick={() => setTheme('dark')} className={`px-3 py-1 text-sm rounded-full ${theme === 'dark' ? 'bg-red-600 text-white' : 'text-white'}`}>Dark</button>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <label htmlFor="notifications" className="text-gray-300">Notifications on new uploads</label>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" value="" className="sr-only peer" defaultChecked/>
                                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <main>
            <Header user={user} activeViewType={activeView.type} setActiveView={setActiveView} onLogout={onLogout} />
            <div className="pb-16 md:pb-0">
                {renderView()}
            </div>
            <BottomNavBar activeViewType={activeView.type} setActiveView={setActiveView} />
            {activeView.type !== 'movieDetail' && <Footer />}
        </main>
    );
};

export default MainInterface;