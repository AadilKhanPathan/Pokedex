import React, { useState } from "react";
import { VscSearchCompact } from "react-icons/vsc";
import Card from "./Card";
import pokeball from "../assets/pokeball.svg.webp";

function Home() {
  const [name, setName] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");

  async function catchPokemon(pokemonNameOrID) {
    if (!pokemonNameOrID) {
      setError("please enter a name");
      return;
    }

    setError("");
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonNameOrID}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setPokemon(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  const handleRandomPokemon = () => {
    const RandomId = Math.floor(Math.random() * 1025) + 1;
    catchPokemon(RandomId);
  };

  return (
    <div className="container">
      <div>
        <div className="heading">
          <h1>Pokédex</h1>
          <div className="random">
            <img
              src={pokeball}
              alt="ramdom pokemon"
              onClick={handleRandomPokemon}
            />
            <span>get random pokemon</span>
          </div>
        </div>

        <div className="searchBar">
          <input
            type="text"
            placeholder="Enter your Pokemon"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                catchPokemon(name);
              }
            }}
          />
          <button className="icon-button" onClick={() => catchPokemon(name)}>
            <VscSearchCompact className="search-icon" />
          </button>
        </div>
      </div>

      <div>{error && <div>{error}</div>}</div>

      <div className="cards">{pokemon && <Card pokemon={pokemon} />}</div>
    </div>
  );
}

export default Home;
