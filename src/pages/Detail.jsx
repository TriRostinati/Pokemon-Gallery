import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function Detail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data));
  }, [name]);

  if (!pokemon) return <p className="text-center text-white">Loading...</p>;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 max-w-2xl mx-auto">
      <img
        src={pokemon.sprites.other["official-artwork"].front_default}
        alt={pokemon.name}
        className="w-48 h-48 mx-auto"
      />
      <h2 className="text-3xl font-bold text-center capitalize mt-4">
        {pokemon.name}
      </h2>
      <p className="text-center text-gray-500">ID: {pokemon.id}</p>

      {/* Types */}
      <div className="mt-4 flex justify-center gap-2">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium"
          >
            {t.type.name}
          </span>
        ))}
      </div>

      {/* Abilities */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Abilities</h3>
        <ul className="list-disc list-inside text-gray-700">
          {pokemon.abilities.map((a) => (
            <li key={a.ability.name} className="capitalize">
              {a.ability.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Stats */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Stats</h3>
        <ul className="space-y-1">
          {pokemon.stats.map((s) => (
            <li key={s.stat.name} className="flex justify-between">
              <span className="capitalize">{s.stat.name}</span>
              <span>{s.base_stat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/"
          className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          ← Back to List
        </Link>
      </div>
    </div>
  );
}
