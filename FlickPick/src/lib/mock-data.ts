export interface Movie {
  id: number;
  title: string;
  description: string;
  poster: string;
  trailerUrl: string;
  year: number;
  genres: string[];
  featured?: boolean;
}

export const movies: Movie[] = [
  {
    id: 1,
    title: 'Cosmic Odyssey',
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: 'https://picsum.photos/seed/1/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2024,
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    featured: true,
  },
  {
    id: 2,
    title: 'Cyber City 2049',
    description:
      'In a dystopian future, a blade runner discovers a long-buried secret that has the potential to plunge what’s left of society into chaos.',
    poster: 'https://picsum.photos/seed/2/500/750',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    year: 2023,
    genres: ['Sci-Fi', 'Thriller', 'Action'],
  },
  {
    id: 3,
    title: 'Echoes of the Past',
    description:
      'A historian discovers a time-traveling device and must prevent a catastrophic change to the timeline.',
    poster: 'https://picsum.photos/seed/3/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2022,
    genres: ['Drama', 'History', 'Sci-Fi'],
  },
  {
    id: 4,
    title: 'The Last Stand',
    description:
      'A small town sheriff and his deputies are the only thing standing in the way of a dangerous drug cartel.',
    poster: 'https://picsum.photos/seed/4/500/750',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    year: 2024,
    genres: ['Action', 'Thriller'],
  },
  {
    id: 5,
    title: 'Ocean Heart',
    description:
      'A young marine biologist discovers a hidden underwater civilization while searching for her missing father.',
    poster: 'https://picsum.photos/seed/5/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2021,
    genres: ['Adventure', 'Fantasy'],
  },
  {
    id: 6,
    title: 'Mountain of Secrets',
    description:
      'Two estranged siblings inherit a map leading to a legendary treasure hidden in a treacherous mountain.',
    poster: 'https://picsum.photos/seed/6/500/750',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    year: 2023,
    genres: ['Adventure', 'Action'],
  },
  {
    id: 7,
    title: 'Code Red',
    description:
      'A brilliant hacker must clear her name after being framed for a massive cyber attack that cripples the world.',
    poster: 'https://picsum.photos/seed/7/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2024,
    genres: ['Thriller', 'Action', 'Drama'],
  },
  {
    id: 8,
    title: 'The Alchemist\'s Heir',
    description:
      'A young apprentice discovers his master\'s dangerous secret, the formula for eternal life, and is hunted by a shadowy organization.',
    poster: 'https://picsum.photos/seed/8/500/750',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    year: 2020,
    genres: ['Fantasy', 'Adventure'],
  },
  {
    id: 9,
    title: 'Solar Flare',
    description:
      'As a massive solar flare threatens to wipe out all life on Earth, a scientist races against time to find a solution.',
    poster: 'https://picsum.photos/seed/9/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2022,
    genres: ['Sci-Fi', 'Thriller'],
  },
  {
    id: 10,
    title: 'Whispers in the Dark',
    description:
      'A detective investigating a series of strange occurrences in a small town uncovers a terrifying local legend.',
    poster: 'https://picsum.photos/seed/10/500/750',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    year: 2023,
    genres: ['Horror', 'Mystery', 'Thriller'],
  },
  {
    id: 11,
    title: 'City of Glass',
    description:
      'In a futuristic city, a detective hunts a killer who can move between reflective surfaces.',
    poster: 'https://picsum.photos/seed/11/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2024,
    genres: ['Sci-Fi', 'Crime', 'Thriller'],
  },
  {
    id: 12,
    title: 'The Silk Road',
    description:
      'A historical epic about the rise of the Silk Road and the merchants who risked everything to traverse it.',
    poster: 'https://picsum.photos/seed/12/500/750',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    year: 2021,
    genres: ['History', 'Drama', 'Adventure'],
  },
  {
    id: 13,
    title: 'Mind Weaver',
    description:
      'A psychologist with the ability to enter her patients\' minds must confront her own demons to save a troubled child.',
    poster: 'https://picsum.photos/seed/13/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2022,
    genres: ['Sci-Fi', 'Drama', 'Thriller'],
  },
  {
    id: 14,
    title: 'Beneath the Ice',
    description:
      'A research team in Antarctica uncovers an ancient organism with the power to reshape the world.',
    poster: 'https://picsum.photos/seed/14/500/750',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    year: 2023,
    genres: ['Sci-Fi', 'Horror'],
  },
  {
    id: 15,
    title: 'The Crimson Blade',
    description:
      'A disgraced samurai seeks redemption by protecting a village from a ruthless warlord.',
    poster: 'https://picsum.photos/seed/15/500/750',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    year: 2020,
    genres: ['Action', 'History', 'Drama'],
  },
];
