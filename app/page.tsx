import PokemonList from "./components/PokemonList";
import type { Pokemon } from "./types.ts";

type PokemonListItem = {
  name: string;
  url: string;
};

async function getPokemons(): Promise<Pokemon[]> {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");

  if (!res.ok) {
    throw new Error("Impossible de charger les Pokémon");
  }

  const data: { results: PokemonListItem[] } = await res.json();

  return data.results.map((pokemon) => {
    const id = Number(pokemon.url.split("/").filter(Boolean).pop());
    return {
      id,
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });
}

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <main className="container">
      <h1>Pokédex</h1>
      <PokemonList pokemons={pokemons} />
    </main>
  );
}