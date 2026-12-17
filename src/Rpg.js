import React from 'react'
import { useState } from 'react'


const Rpg = () => {

  const [character, setCharacter] = useState({
    name: "Hero",
    stats: { health: 100, mana: 50 }
  });

  const { health, mana } = character.stats;

  function handleNameChange(e){
    setCharacter({
      ...character,
      name: e.target.value
    });
  }

  function takeDamage(){
    setCharacter({
      ...character,
      stats: {
        ...character.stats,
        health: character.stats.health - 15
      }
    });
  }

  return (
    <>
    <center>
      <h2>{character.name}</h2>

      <p style={{color: health < 20 ? "red" : "black"}}>
        Health: {health}
      </p>

      <p>Mana: {mana}</p>

      <input 
        type="text" 
        placeholder="Rename character"
        onChange={handleNameChange}
      />

      <button onClick={takeDamage}>
        Take Damage
      </button>
      </center>
    </>
  );
}


export default Rpg;