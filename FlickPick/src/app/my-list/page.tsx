'use client';

import Link from 'next/link';

import {useWatchlist} from '@/context/watchlist-context';
import {Header} from '@/components/header';
import {MovieCard} from '@/components/movie-card';
import {Button} from '@/components/ui/button';

export default function MyListPage() {
  const {watchlist} = useWatchlist();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-24 container mx-auto px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">My List</h1>
        {watchlist.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {watchlist.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center h-[50vh]">
            <h2 className="text-2xl font-semibold">Your watchlist is empty</h2>
            <p className="text-muted-foreground mt-2">
              Add shows and movies to your list to watch them later.
            </p>
            <Link href="/">
              <Button className="mt-6">Browse Movies</Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
