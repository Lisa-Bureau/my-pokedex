import { useEffect, useRef } from "react";
import "../card.css";

interface PokemonCardProps {
  pokemon: Pokemon;
}

interface Pokemon {
  name: string;
  imgSrc?: string;
}

function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <figure className={`card ${pokemon.name}`}>
      <img src={pokemon.imgSrc} alt={pokemon.name} />
      <figcaption>{pokemon.name}</figcaption>
    </figure>
  );
}

export default PokemonCard;
