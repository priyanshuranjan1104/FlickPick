'use client';

import {useMemo, useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {Info, Play} from 'lucide-react';

import type {Movie} from '@/lib/mock-data';
import {Header} from '@/components/header';
import {MovieCarousel} from '@/components/movie-carousel';
import {Button} from '@/components/ui/button';
import {AddToWatchlistButton} from './add-to-watchlist-button';

export function HomePageClient({
  featuredMovie,
  recommendedMovies,
  popularMovies,
  scifiMovies,
  dramaMovies,
}: {
  featuredMovie: Movie;
  recommendedMovies: Movie[];
  popularMovies: Movie[];
  scifiMovies: Movie[];
  dramaMovies: Movie[];
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const allMovies = useMemo(
    () => [...recommendedMovies, ...popularMovies, ...scifiMovies, ...dramaMovies],
    [recommendedMovies, popularMovies, scifiMovies, dramaMovies]
  );
  
  const filteredMovies = useMemo(() => {
    if (!searchQuery) return [];
    
    const lowercasedQuery = searchQuery.toLowerCase();
    const uniqueMovies = new Map<number, Movie>();
    
    allMovies.forEach(movie => {
      if (movie.title.toLowerCase().includes(lowercasedQuery)) {
        uniqueMovies.set(movie.id, movie);
      }
    });
    
    return Array.from(uniqueMovies.values());
  }, [searchQuery, allMovies]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative h-[60vh] md:h-[90vh] w-full">
          <Image
            src={featuredMovie.poster}
            alt={featuredMovie.title}
            fill
            className="object-cover object-top"
            priority
            data-ai-hint="movie poster"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-12 w-full md:w-2/3 lg:w-1/2">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg">
              {featuredMovie.title}
            </h2>
            <p className="mt-2 md:mt-4 text-sm md:text-base text-foreground/80 drop-shadow-md line-clamp-3">
              {featuredMovie.description}
            </p>
            <div className="flex items-center gap-4 mt-4 md:mt-6">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Play className="mr-2 h-6 w-6" /> Play
              </Button>
              <Link href={`/movie/${featuredMovie.id}`}>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-secondary/50 hover:bg-secondary/80"
                >
                  <Info className="mr-2 h-6 w-6" /> More Info
                </Button>
              </Link>
              <AddToWatchlistButton movie={featuredMovie} />
            </div>
          </div>
        </div>

        {/* Movie Carousels */}
        <div className="py-8 md:py-12 space-y-8 md:space-y-12 -mt-16 md:-mt-24 relative z-10">
          {searchQuery ? (
            <MovieCarousel title="Search Results" movies={filteredMovies} />
          ) : (
            <>
              {recommendedMovies.length > 0 && (
                <MovieCarousel
                  title="Recommended for You"
                  movies={recommendedMovies}
                />
              )}
              <MovieCarousel
                title="Popular on FlickPick"
                movies={popularMovies}
              />
              <MovieCarousel
                title="Sci-Fi Adventures"
                movies={scifiMovies}
              />
              <MovieCarousel title="Thrilling Dramas" movies={dramaMovies} />
            </>
          )}
        </div>
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        © {new Date().getFullYear()} FlickPick. All rights reserved.
      </footer>
    </div>
  );
}
