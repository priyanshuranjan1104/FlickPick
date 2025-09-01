import Image from 'next/image';
import {notFound} from 'next/navigation';
import {Play} from 'lucide-react';

import {movies} from '@/lib/mock-data';
import {Header} from '@/components/header';
import {Button} from '@/components/ui/button';
import {AddToWatchlistButton} from '@/components/add-to-watchlist-button';
import {Badge} from '@/components/ui/badge';
import {MovieCarousel} from '@/components/movie-carousel';

export default async function MovieDetailsPage({
  params,
}: {
  params: {id: string};
}) {
  const movie = movies.find(m => m.id === parseInt(params.id, 10));

  if (!movie) {
    notFound();
  }

  const relatedMovies = movies.filter(
    m =>
      m.id !== movie.id && m.genres.some(g => movie.genres.includes(g))
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-16">
        <div className="relative h-[50vh] w-full">
          <Image
            src={movie.poster}
            alt={movie.title}
            fill
            className="object-cover object-top opacity-30"
            priority
            data-ai-hint="movie poster"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-background/50" />
        </div>
        <div className="container mx-auto px-4 md:px-8 -mt-32 lg:-mt-48 relative z-10 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <Image
                src={movie.poster}
                alt={movie.title}
                width={500}
                height={750}
                className="rounded-lg shadow-2xl w-full"
                data-ai-hint="movie poster"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-3 pt-8">
              <h1 className="text-4xl md:text-5xl font-bold">{movie.title}</h1>
              <div className="flex items-center gap-4 text-muted-foreground mt-2">
                <span>{movie.year}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {movie.genres.map(genre => (
                  <Badge key={genre} variant="secondary">
                    {genre}
                  </Badge>
                ))}
              </div>
              <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-3xl">
                {movie.description}
              </p>
              <div className="flex items-center gap-4 mt-8">
                <Button size="lg">
                  <Play className="mr-2 h-6 w-6" /> Play Trailer
                </Button>
                <AddToWatchlistButton movie={movie} />
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-6">Trailer</h2>
            <div className="aspect-video max-w-4xl">
              <iframe
                className="w-full h-full rounded-lg"
                src={movie.trailerUrl}
                title={`${movie.title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
          {relatedMovies.length > 0 && (
            <div className="mt-16">
              <MovieCarousel title="More Like This" movies={relatedMovies} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
