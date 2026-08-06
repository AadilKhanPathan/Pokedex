import React, { useState } from "react";
import "./Home";

function Card({ pokemon }) {
  const [isShiny, setIsShiny] = useState(false);

  const frontSprite = isShiny
    ? pokemon.sprites.front_shiny
    : pokemon.sprites.front_default;
  const backSprite = isShiny
    ? pokemon.sprites.back_shiny
    : pokemon.sprites.back_default;

  return (
    <div className="card">
      <div className="card-header">
        <h2>{pokemon.name}</h2>
        <button className="toggle" onClick={() => setIsShiny(!isShiny)}>
          {isShiny ? "showing shiny" : "show shiny version"}
        </button>
      </div>

      <div className="images">
        <img src={frontSprite} alt={pokemon.name} />
        <img src={backSprite} alt={pokemon.name} />
      </div>

      <div className="types_measurments">
        <div className="types">
          <h4>Types</h4>

          {pokemon.types.map((type) => (
            <span className="type" key={type.slot}>
              <img
                className="icons"
                src={`/public/${type.type.name}.png`}
                alt=""
              />{type.type.name}
            </span>
          ))}
        </div>

        <div className="measurement">
          <p>height: {pokemon.height / 10} m</p>
          <p>weight: {pokemon.weight / 10} kg</p>
        </div>
      </div>

      <div className="stats_abilities">
        <div className="stats">
          <h3>Stats</h3>
          {pokemon.stats.map((stat) => (
            <p key={stat.stat.name}>
              {stat.stat.name}: {stat.base_stat}
            </p>
          ))}
        </div>
        <div className="abilities">
          <h4>Abilities</h4>

          {pokemon.abilities.map((ability) => (
            <p key={ability.ability.name}>{ability.ability.name}</p>
          ))}
        </div>
      </div>

      <p>Base experience: {pokemon.base_experience}</p>
    </div>
  );
}

export default Card;
