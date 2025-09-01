import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type {Movie} from '@/lib/mock-data';
import {MovieCard} from './movie-card';

export function MovieCarousel({
  title,
  movies,
}: {
  title: string;
  movies: Movie[];
}) {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="px-4 md:px-8 lg:px-12">
      <h3 className="text-xl md:text-2xl font-semibold mb-4">{title}</h3>
      <Carousel
        opts={{
          align: 'start',
          loop: false,
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {movies.map(movie => (
            <CarouselItem
              key={movie.id}
              className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-2 md:pl-4"
            >
              <MovieCard movie={movie} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 border-none text-white disabled:hidden md:flex" />
        <CarouselNext className="absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 border-none text-white disabled:hidden md:flex" />
      </Carousel>
    </div>
  );
}
