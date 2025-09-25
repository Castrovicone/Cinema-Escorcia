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
        </div>

      </div>
    </div>
  );
}

export default MovieCard;