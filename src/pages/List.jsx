import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function List() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=24")
      .then((res) => res.json())
      .then((data) => {
        setPokemons(data.results);
        setLoading(false);
      });
  }, []);

  // Skeleton Loader
  const SkeletonCard = () => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gray-200 animate-pulse h-28 w-full"></div>
      <div className="p-3">
        <div className="h-4 w-20 bg-gray-200 animate-pulse rounded mx-auto"></div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
      {loading
        ? // tampilkan 12 skeleton card
          Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
        : pokemons.map((pokemon, index) => {
            const pokeId = index + 1;
            const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeId}.png`;

            return (
              <Link
                key={pokemon.name}
                to={`/pokemon/${pokemon.name}`}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition"
              >
                <div className="bg-gray-100 flex items-center justify-center">
                  <img
                    src={image}
                    alt={pokemon.name}
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <div className="p-3 text-center">
                  <h2 className="capitalize font-semibold text-lg">
                    {pokemon.name}
                  </h2>
                </div>
              </Link>
            );
          })}
    </div>
  );
}
