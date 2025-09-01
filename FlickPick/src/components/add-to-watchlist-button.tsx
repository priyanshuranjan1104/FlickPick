"use client";

import {Check, Plus} from 'lucide-react';

import {useWatchlist} from '@/context/watchlist-context';
import type {Movie} from '@/lib/mock-data';
import {Button} from './ui/button';
import {cn} from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

export function AddToWatchlistButton({
  movie,
  isIcon = false,
}: {
  movie: Movie;
  isIcon?: boolean;
}) {
  const {addToWatchlist, removeFromWatchlist, isMovieInWatchlist} =
    useWatchlist();
  const inWatchlist = isMovieInWatchlist(movie.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation if it's on a card
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const tooltipLabel = inWatchlist
    ? 'Remove from watchlist'
    : 'Add to watchlist';

  if (isIcon) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={handleClick}
              className={cn(
                'absolute top-2 right-2 z-20 p-2 bg-black/60 rounded-full text-white hover:bg-black/80 hover:scale-110 transition-all',
                inWatchlist && 'bg-accent/80'
              )}
              aria-label={tooltipLabel}
            >
              {inWatchlist ? (
                <Check className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{tooltipLabel}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <Button
      size="lg"
      variant="secondary"
      className="bg-secondary/50 hover:bg-secondary/80"
      onClick={handleClick}
    >
      {inWatchlist ? (
        <Check className="mr-2 h-6 w-6" />
      ) : (
        <Plus className="mr-2 h-6 w-6" />
      )}
      My List
    </Button>
  );
}
