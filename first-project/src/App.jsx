// import Header from './componets/Header/Header'
// import Hero from './componets/Hero/Hero'
// import BookCard from './componets/BookCard/BookCard'
// import About from './componets/About/About'
// import Footer from './componets/Footer/Footer'

// import { use } from "react";

// import CharacterCard from './componets/CharacterCard/CharacterCard'

// import FACT from '/assets/FACT.png'
// import FACT2 from '/assets/FACT2.png'
// import FACT3 from '/assets/FACT3.png'
// import FACT4 from '/assets/FACT4.png'

import "./App.css";
import { useState } from "react"

// function App() {
//   const [count, setCount] = useState(0);
//   return (
//     <>
//       <h1 onClick={()=>setCount(()=>('Labas'))}>Value: {count}</h1>
//     </>
//   );
// }
// export default App;

// function Example() {
//   const [count, setCount] = useState(0);
//   return (
//     <div>
//       <p>You clicked {count} times</p>
//       <button onClick={() => setCount(count + 1)}>
//         Click me
//       </button>
//       <button onClick={() => setCount(count - 1)}>
//         Do not click me
//       </button>
//     </div>
//   );
// }
// export default Example;

function App() {

  const [day, setDay] = useState(false);
  const [count, setCount] = useState(0)
  function checkDayStatus() {
    setDay(!day);

  };
  function counting() {
    setCount(count => count + 1)
    setCount(count => count + 1)
    setCount(count => count + 1)
  };

  return (
    <>
      <h1 style={{ color: day ? 'green' : 'red' }}>My day: {day == true ? 'Good day': 'Bad day'}</h1>
      <p onClick={() => counting}>Count: {count}</p>
      <button onClick={checkDayStatus}>Set day to {day == true ? 'Good' : 'Bad'}</button>
    </>
  );
}
export default App;