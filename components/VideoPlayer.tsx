
import React, { useState } from 'react';
import { Movie } from '../types';
import { CloseIcon } from '../constants';

interface VideoPlayerProps {
    movie: Movie;
    onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ movie, onClose }) => {
    const [quality, setQuality] = useState('720p');

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            <div className="flex items-center justify-between p-4 bg-black/50 absolute top-0 left-0 right-0 z-10">
                <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
                <div className="flex items-center space-x-4">
                     <select 
                        value={quality} 
                        onChange={(e) => setQuality(e.target.value)}
                        className="bg-transparent text-white border border-gray-500 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    >
                        <option value="480p">480p</option>
                        <option value="720p">720p</option>
                        <option value="1080p">1080p</option>
                    </select>
                    <button onClick={onClose} className="text-white hover:text-gray-300">
                        <CloseIcon className="h-8 w-8" />
                    </button>
                </div>
            </div>
            <video
                src={movie.videoUrl}
                className="w-full h-full object-contain"
                autoPlay
                controls
            />
        </div>
    );
};

export default VideoPlayer;
