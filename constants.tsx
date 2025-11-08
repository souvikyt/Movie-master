import React from 'react';
import { Movie, Category, User } from './types';

export const MOCK_MOVIES: Movie[] = [
  { id: 1, title: "Galaxy Quest", description: "An interstellar adventure of epic proportions. When their ship is damaged, a group of explorers must find a way back home.", posterUrl: "https://picsum.photos/seed/galaxy/400/600", rating: 8.8, duration: "2h 30m", genres: ["Sci-Fi Hits", "Action & Adventure"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
  { id: 2, title: "Cyberpunk City", description: "In a neon-drenched future, a detective uncovers a conspiracy that could change everything.", posterUrl: "https://picsum.photos/seed/cyberpunk/400/600", rating: 9.1, duration: "2h 15m", genres: ["Sci-Fi Hits", "Trending Now"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
  { id: 3, title: "The Last Stand", description: "A lone warrior must defend his village from an invading horde.", posterUrl: "https://picsum.photos/seed/stand/400/600", rating: 7.9, duration: "1h 55m", genres: ["Action & Adventure", "Critically Acclaimed Dramas", "Trending Now"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
  { id: 4, title: "Ocean's Heart", description: "A touching story of love, loss, and the power of the sea.", posterUrl: "https://picsum.photos/seed/ocean/400/600", rating: 8.5, duration: "2h 5m", genres: ["Critically Acclaimed Dramas"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
  { id: 5, title: "Midnight Whispers", description: "A psychological thriller where nothing is as it seems.", posterUrl: "https://picsum.photos/seed/midnight/400/600", rating: 8.2, duration: "2h 10m", genres: ["Thriller", "Trending Now"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
  { id: 6, title: "Cosmic Comedy", description: "Two aliens try to understand human culture with hilarious results.", posterUrl: "https://picsum.photos/seed/comedy/400/600", rating: 7.5, duration: "1h 45m", genres: ["Comedy", "Sci-Fi Hits"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
  { id: 7, title: "Forgotten Kingdom", description: "An archaeologist discovers a lost city with a dangerous secret.", posterUrl: "https://picsum.photos/seed/kingdom/400/600", rating: 8.4, duration: "2h 20m", genres: ["Action & Adventure"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
  { id: 8, title: "The Inventor", description: "The true story of a brilliant mind who changed the world.", posterUrl: "https://picsum.photos/seed/inventor/400/600", rating: 9.0, duration: "2h 0m", genres: ["Critically Acclaimed Dramas"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
  { id: 9, title: "Project Chimera", description: "A top-secret experiment goes wrong, unleashing a new kind of threat.", posterUrl: "https://picsum.photos/seed/chimera/400/600", rating: 8.1, duration: "1h 50m", genres: ["Action & Adventure", "Sci-Fi Hits", "Horror"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
  { id: 10, title: "Love in Paris", description: "An American tourist and a French artist find love in the city of lights.", posterUrl: "https://picsum.photos/seed/paris/400/600", rating: 7.8, duration: "1h 40m", genres: ["Romance", "Comedy"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
  { id: 11, title: "Mountain's Fury", description: "A group of climbers are trapped on a peak during a deadly storm.", posterUrl: "https://picsum.photos/seed/mountain/400/600", rating: 7.2, duration: "1h 35m", genres: ["Thriller", "Action & Adventure"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4" },
  { id: 12, title: "The Grand Heist", description: "A team of elite thieves attempts an impossible robbery.", posterUrl: "https://picsum.photos/seed/heist/400/600", rating: 8.7, duration: "2h 25m", genres: ["Action & Adventure", "Crime", "Trending Now"], videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4" },
  { id: 13, title: "Aethelgard's Rise", description: "A historical epic of a warrior queen uniting her people.", posterUrl: "https://picsum.photos/seed/aethelgard/400/600", rating: 0, duration: "", genres: ["Coming Soon"], videoUrl: "", releaseDate: "Coming Next Month" },
  { id: 14, title: "Dimension Drift", description: "A scientist accidentally opens a portal to another reality and must find his way back.", posterUrl: "https://picsum.photos/seed/dimension/400/600", rating: 0, duration: "", genres: ["Coming Soon"], videoUrl: "", releaseDate: "Coming in 2 Weeks" },
];

export const MOCK_CATEGORIES: Omit<Category, 'movies'>[] = [
  { id: 1, title: "Trending Now" },
  { id: 2, title: "Sci-Fi Hits" },
  { id: 3, title: "Action & Adventure" },
  { id: 4, title: "Critically Acclaimed Dramas" },
  { id: 5, title: "Comedy"},
  { id: 6, title: "Thriller"},
  { id: 7, title: "Romance"},
  { id: 8, title: "Coming Soon" },
];

export const MOCK_USERS: User[] = [
    { id: 1, name: "Alex Doe", email: "alex.doe@example.com", profilePictureUrl: "https://picsum.photos/seed/user1/100/100" },
    { id: 2, name: "Jane Smith", email: "jane.smith@example.com", profilePictureUrl: "https://picsum.photos/seed/user2/100/100" },
    { id: 3, name: "John Appleseed", email: "john.appleseed@example.com", profilePictureUrl: "https://picsum.photos/seed/user3/100/100" },
    { id: 4, name: "Emily White", email: "emily.white@example.com", profilePictureUrl: "https://picsum.photos/seed/user4/100/100" },
];


// --- ICONS ---

export const PlayIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
);

export const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>
);

export const CheckIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
);

export const InfoIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg>
);

export const SearchIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>
);

export const CloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" /></svg>
);

export const ChevronDownIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" /></svg>
);

export const ChevronLeftIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
);
export const ChevronRightIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
);


export const DashboardIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-1.72.62-3.29 1.58-4.42L5.17 5.17A8.932 8.932 0 0 0 3 12a9 9 0 1 0 18 0c0-2.21-.8-4.24-2.17-5.83z" /></svg>
);

export const MoviesIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z" /></svg>
);

export const StarIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
);

export const CategoriesIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.86L12 5.84zM21.41 11.58l-9-9C12.04 2.21 11.53 2 11 2H3c-1.1 0-2 .9-2 2v8c0 .53.21 1.04.59 1.41l9 9c.39.39.9.59 1.41.59s1.02-.2 1.41-.59l7-7c.39-.39.59-.9.59-1.41s-.2-1.02-.59-1.42zM13 20.99l-9-9V4h8l9 9-7 7zM6.5 8C5.67 8 5 7.33 5 6.5S5.67 5 6.5 5 8 5.67 8 6.5 7.33 8 6.5 8z"/></svg>
);

export const UserIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
);

export const BellIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/></svg>
);

export const CheckCircleIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
);

export const InfoCircleIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
);

export const DownloadIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
);

export const HomeIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
);

export const HomeSolidIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
);

export const SearchSolidIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>
);

export const DownloadSolidIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
);

export const UserSolidIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
);