import Header from './componets/Header/Header'
import CharacterCard from './componets/CharacterCard/CharacterCard'
import { characters } from './data/characters.js'
import { useState } from 'react'
import './App.css'

function App() {
  
  return (
    <div className="App">
      <Header title="Character Catalog" />
      <div className="CharacterList">
        {characters.map((character, index) => (
          <CharacterCard
            key={index.id}
            name={character.name}
            age={character.age}
            job={character.job}
            image={character.image}
          />
        ))}
      </div>
    </div>
  )
}

export default App