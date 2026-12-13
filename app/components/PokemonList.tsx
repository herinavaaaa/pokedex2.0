"use client";

import { useState } from "react";
import type { Pokemon } from "../types.ts";

type PokemonListProps = {
  pokemons: Pokemon[];
};

export default function PokemonList({ pokemons }: PokemonListProps) {
  const [search, setSearch] = useState<string>("");

  const filtered = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <>
      <input
        className="search"
        type="text"
        placeholder="Rechercher un Pokémon..."
        value={search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearch(e.target.value)
        }
      />

      <p className="count">{filtered.length} résultat(s)</p>

      {filtered.length === 0 ? (
        <p className="message">Aucun Pokémon trouvé.</p>
      ) : (
        <div className="grid">
          {filtered.map((pokemon) => (
            <div key={pokemon.id} className="card">
              <span className="number">#{pokemon.id}</span>
              <img
                src={pokemon.image}
                alt={pokemon.name}
                width={120}
                height={120}
                loading="lazy"
              />
              <h2>{pokemon.name}</h2>
            </div>
          ))}
        </div>
      )}
    </>
  );
}