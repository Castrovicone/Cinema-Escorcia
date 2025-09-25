interface Movie {
  id: number;
  name: string;
  posterImg: string;
  rating: number;
  genres: { id: number; name:string }[];
}

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="card bg-base-300 shadow-xl movie-card group overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="relative">
        <img
          src={movie.posterImg}
          alt={movie.name}
          className="w-full h-96 object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className="badge badge-soft badge-primary">
            {movie.rating.toFixed(1)}/10
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-primary text-lg mb-2 truncate">{movie.name}</h3>
        <div className="flex flex-wrap gap-2">
          {/* Aquí podrías mapear los géneros si lo necesitas */}
        </div>
      </div>
    </div>
  );
}
// ---------------------------------


// 1. Definimos la lista de películas de anime.
const animeMovies = [
  {
    id: 1,
    name: 'El Viaje de Chihiro',
    posterImg: 'https://placehold.co/400x600/1a202c/ffffff?text=Chihiro',
    rating: 8.6,
    genres: [{ id: 1, name: 'Aventura' }, { id: 2, name: 'Fantasía' }]
  },
  {
    id: 2,
    name: 'Akira',
    posterImg: 'https://placehold.co/400x600/4a5568/ffffff?text=Akira',
    rating: 8.0,
    genres: [{ id: 3, name: 'Acción' }, { id: 4, name: 'Ciencia Ficción' }]
  },
  {
    id: 3,
    name: 'Your Name (Kimi no Na wa)',
    posterImg: 'https://placehold.co/400x600/718096/ffffff?text=Your+Name',
    rating: 8.4,
    genres: [{ id: 5, name: 'Romance' }, { id: 6, name: 'Drama' }]
  },
  {
    id: 4,
    name: 'La Princesa Mononoke',
    posterImg: 'https://placehold.co/400x600/2d3748/ffffff?text=Mononoke',
    rating: 8.4,
    genres: [{ id: 1, name: 'Aventura' }, { id: 2, name: 'Fantasía' }]
  },
  {
    id: 5,
    name: 'A Silent Voice (Koe no Katachi)',
    posterImg: 'https://placehold.co/400x600/a0aec0/ffffff?text=A+Silent+Voice',
    rating: 8.2,
    genres: [{ id: 6, name: 'Drama' }, { id: 7, name: 'Escolar' }]
  }
];

function App() {
  return (
    // Contenedor principal con fondo oscuro y padding
    <div className="bg-gray-900 min-h-screen p-8">
      <h1 className="text-4xl font-bold text-white text-center mb-10">
        Películas de Anime
      </h1>

      {/* 2. Usamos un grid para mostrar las tarjetas de forma ordenada */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        
        {/* 3. Usamos .map() para crear un componente MovieCard por cada película en la lista */}
        {animeMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
        
      </div>
    </div>
  );
}

export default App;