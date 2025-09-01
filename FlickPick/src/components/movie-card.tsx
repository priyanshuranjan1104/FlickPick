import Link from 'next/link';
import Image from 'next/image';
import {Play} from 'lucide-react';

import type {Movie} from '@/lib/mock-data';
import {Card, CardContent} from '@/components/ui/card';
import {AddToWatchlistButton} from './add-to-watchlist-button';

export function MovieCard({movie}: {movie: Movie}) {
  return (
    <Link href={`/movie/${movie.id}`} className="block group">
      <Card className="overflow-hidden border-0 bg-card rounded-lg relative aspect-[2/3] transform transition-transform duration-300 ease-in-out md:hover:scale-105">
        <CardContent className="p-0">
          <Image
            src={movie.poster}
            alt={movie.title}
            width={500}
            height={750}
            className="w-full h-full object-cover"
            data-ai-hint="movie poster"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="p-3 bg-black/50 rounded-full border-2 border-white">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <h4 className="font-bold text-white text-base truncate drop-shadow-lg">
              {movie.title}
            </h4>
          </div>
          <AddToWatchlistButton movie={movie} isIcon={true} />
        </CardContent>
      </Card>
    </Link>
  );
}
