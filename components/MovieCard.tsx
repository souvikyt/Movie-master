import React from 'react';
import { Movie } from '../types';
import { PlayIcon, PlusIcon, CheckIcon, InfoIcon, ChevronDownIcon, BellIcon, DownloadIcon } from '../constants';

interface MovieCardProps {
    movie: Movie;
    onPlay: (movie: Movie) => void;
    onToggleMyList: (movie: Movie) => void;
    onToggleDownload: (movie: Movie) => void;
    onShowDetails: (movie: Movie) => void;
    isInMyList: boolean;
    isInDownloads: boolean;
    onNotifyMe: (movie: Movie) => void;
    isVertical?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onPlay, onToggleMyList, onToggleDownload, onShowDetails, isInMyList, isInDownloads, onNotifyMe, isVertical = false }) => {
    const cardClass = isVertical
        ? 'w-full aspect-[2/3] flex-shrink-0'
        : 'w-40 md:w-60 aspect-[16/9] flex-shrink-0';
        
    const isComingSoon = !!movie.releaseDate;

    return (
        <div 
            className={`${cardClass} bg-gray-800 rounded-md overflow-hidden relative group transform hover:scale-105 hover:z-10 transition-transform duration-300 shadow-lg`}
        >
            <img 
                src={isVertical ? movie.posterUrl : movie.posterUrl.replace('/400/600', '/480/270')} 
                alt={movie.title} 
                className="w-full h-full object-cover" 
            />
            {isComingSoon && (
                <div className="absolute top-2 -left-8 transform -rotate-45 bg-red-600 text-white text-xs font-bold px-8 py-1">SOON</div>
            )}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                <h4 className="text-white text-base font-bold truncate">{movie.title}</h4>
                <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                        {!isComingSoon ? (
                            <>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onPlay(movie); }} 
                                    className="flex items-center justify-center h-8 w-8 bg-white rounded-full text-black hover:bg-gray-200 transition-transform hover:scale-110"
                                    aria-label={`Play ${movie.title}`}
                                >
                                    <PlayIcon className="h-5 w-5 ml-0.5" />
                                </button>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onToggleMyList(movie); }} 
                                    className="flex items-center justify-center h-8 w-8 border-2 border-gray-400 rounded-full text-white hover:border-white transition-transform hover:scale-110"
                                    aria-label={isInMyList ? 'Remove from My List' : 'Add to My List'}
                                >
                                    {isInMyList ? <CheckIcon className="h-5 w-5" /> : <PlusIcon className="h-5 w-5" />}
                                </button>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onToggleDownload(movie); }} 
                                    className="flex items-center justify-center h-8 w-8 border-2 border-gray-400 rounded-full text-white hover:border-white transition-transform hover:scale-110"
                                    aria-label={isInDownloads ? 'Remove from Downloads' : 'Download'}
                                >
                                    {isInDownloads ? <CheckIcon className="h-5 w-5" /> : <DownloadIcon className="h-5 w-5" />}
                                </button>
                            </>
                        ) : (
                             <button 
                                onClick={(e) => { e.stopPropagation(); onNotifyMe(movie); }} 
                                className="flex items-center justify-center h-8 w-8 border-2 border-gray-400 rounded-full text-white hover:border-white transition-transform hover:scale-110"
                                aria-label={`Notify me about ${movie.title}`}
                             >
                                <BellIcon className="h-5 w-5" />
                            </button>
                        )}
                    </div>
                    <button 
                        onClick={(e) => { e.stopPropagation(); onShowDetails(movie); }} 
                        className="flex items-center justify-center h-8 w-8 border-2 border-gray-400 rounded-full text-white hover:border-white transition-transform hover:scale-110"
                        aria-label={`More info about ${movie.title}`}
                    >
                        <ChevronDownIcon className="h-5 w-5" />
                    </button>
                </div>
                 <div className="text-xs text-gray-300 mt-2 flex items-center space-x-2">
                    {isComingSoon ? (
                        <span className="font-semibold text-yellow-400">{movie.releaseDate}</span>
                    ) : (
                        <>
                            <span className="text-green-400 font-semibold">{movie.rating.toFixed(1)}</span>
                            <span>{movie.duration}</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MovieCard;