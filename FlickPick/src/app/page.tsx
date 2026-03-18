import {personalizedRecommendations} from '@/ai/flows/personalized-recommendations';
import {HomePageClient} from '@/components/home-page-client';
import {movies, type Movie} from '@/lib/mock-data';

export default async function Home() {
  const viewingHistory = ['Cosmic Odyssey', 'Cyber City 2049']; // Hardcoded viewing history for recommendations

  let recommendations: Movie[] = [];
  try {
    const result = await personalizedRecommendations({viewingHistory});
    const recommendedTitles = new Set(result.recommendations);
    recommendations = movies.filter(movie =>
      recommendedTitles.has(movie.title)
    );
  } catch (error) {
    console.error('Failed to get AI recommendations:', error);
    // Fallback to a default category if AI fails
    recommendations = movies
      .filter(m => m.genres.includes('Action'))
      .slice(0, 5);
  }

  const featuredMovie = movies.find(m => m.featured) || movies[0];

  const popularMovies = movies.filter(m => !m.featured);
  const scifiMovies = movies.filter(
    m => m.genres.includes('Sci-Fi') && m.id !== featuredMovie.id
  );
  const dramaMovies = movies.filter(
    m => m.genres.includes('Drama') && m.id !== featuredMovie.id
  );

  return (
    <HomePageClient
      featuredMovie={featuredMovie}
      recommendedMovies={recommendations}
      popularMovies={popularMovies}
      scifiMovies={scifiMovies}
      dramaMovies={dramaMovies}
    />
  );
}
