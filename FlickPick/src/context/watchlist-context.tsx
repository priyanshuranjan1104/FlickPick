"use client";

import type {ReactNode} from 'react';
import React, {createContext, useContext, useState, useEffect} from 'react';
import {useToast} from '@/hooks/use-toast';
import type {Movie} from '@/lib/mock-data';

interface WatchlistContextType {
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (movieId: number) => void;
  isMovieInWatchlist: (movieId: number) => boolean;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(
  undefined
);

export const WatchlistProvider = ({children}: {children: ReactNode}) => {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const {toast} = useToast();

  useEffect(() => {
    try {
      const storedWatchlist = localStorage.getItem('flickpick-watchlist');
      if (storedWatchlist) {
        setWatchlist(JSON.parse(storedWatchlist));
      }
    } catch (error) {
      console.error('Failed to parse watchlist from localStorage', error);
      setWatchlist([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('flickpick-watchlist', JSON.stringify(watchlist));
    } catch (error) {
      console.error('Failed to save watchlist to localStorage', error);
    }
  }, [watchlist]);

  const addToWatchlist = (movie: Movie) => {
    setWatchlist(prev => {
      if (prev.find(item => item.id === movie.id)) {
        return prev; // Already in watchlist
      }
      toast({
        title: 'Added to Watchlist',
        description: `${movie.title} has been added to your list.`,
      });
      return [...prev, movie];
    });
  };

  const removeFromWatchlist = (movieId: number) => {
    setWatchlist(prev => {
      const movieToRemove = prev.find(item => item.id === movieId);
      if (movieToRemove) {
        toast({
          title: 'Removed from Watchlist',
          description: `${movieToRemove.title} has been removed from your list.`,
        });
      }
      return prev.filter(movie => movie.id !== movieId);
    });
  };

  const isMovieInWatchlist = (movieId: number) => {
    return watchlist.some(movie => movie.id === movieId);
  };

  return (
    <WatchlistContext.Provider
      value={{watchlist, addToWatchlist, removeFromWatchlist, isMovieInWatchlist}}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (context === undefined) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
};
