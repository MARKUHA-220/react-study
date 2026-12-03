import Header from './componets/Header/Header'
import CharacterCard from './componets/CharacterCard/CharacterCard'
import { characters } from './data/characters.js'
import { useState } from 'react'
import './App.css'

function App() {
  const [characterList, setCharacterList] = useState(characters)
  return (
    <div className="App">
      <Header title="Character Catalog" />
      <div className="CharacterList">
        {characterList.map((character) => (
          <CharacterCard
            key={character.id}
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