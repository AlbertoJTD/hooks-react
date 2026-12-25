import { useEffect, useState } from "react";

interface Pokemon {
  id: number;
  name: string;
  imageUrl: string;
  formatedNumber: string;
}

interface Props {
  id: number
}

export function usePokemon({ id }: Props) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const getPokemonById = async(id: number) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();

    setPokemon({
      id: id,
      name: data.name,
      imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ id }.png`,
      formatedNumber: id.toString().padStart(3, '0')
    });

    setIsLoading(false);
  }

  useEffect(() => {
    getPokemonById(id);
  }, [id])
  

  return {
    // props
    pokemon,
    isLoading
  };
}
