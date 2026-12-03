import { useState } from "react"
import "./App.css";
import CompCard from './componets/CompCard/CompCard';

function App() {
  // const [delet, setDelet] = useState(
  //   // setDelet(delet =>
  //   //   delet.filter(delet => delet.id !== id)
  //   // )
  // );
  const [comp, setComp] = useState(
    {
      id: 1,
      name: "MSI Cyborg A17",
      params: "CPU: AMD Ryzen 7 7840HS, GPU: AMD Radeon RX 7800S, RAM: 16GB DDR5, Storage: 1TB SSD, Display: 17.3-inch QHD+ 165Hz, Battery: 99.9Wh, OS: Windows 11 PRO Linux killer",
      description: "The MSI Cyborg A17 is a high-performance gaming laptop designed for gamers and content creators. It features the latest AMD Ryzen 7 7840HS processor and AMD Radeon RX 7800S graphics card, providing exceptional performance for gaming and multitasking. With 16GB of DDR5 RAM and a 1TB SSD, it offers fast storage and smooth performance. The 17.3-inch QHD+ display with a 165Hz refresh rate ensures stunning visuals and fluid gameplay. Additionally, the laptop is equipped with a large 99.9Wh battery, allowing for extended usage without frequent charging. Running on Windows 11 PRO, the MSI Cyborg A17 is a powerful and versatile machine for both work and play.",
      price: 1999,
      status: true,
      quantity: 10,
      img: "https://www.kilobaitas.lt//ImageHandler.ashx?ImageUrl=ItemImages%2fLocal%2f1222627%2fElko_1450407_976732.jpg"
    },
    {
      id: 2,
      name: "MSI Cyborg A17",
      params: "CPU: AMD Ryzen 7 7840HS, GPU: AMD Radeon RX 7800S, RAM: 16GB DDR5, Storage: 1TB SSD, Display: 17.3-inch QHD+ 165Hz, Battery: 99.9Wh, OS: Windows 11 PRO Linux killer",
      description: "The MSI Cyborg A17 is a high-performance gaming laptop designed for gamers and content creators. It features the latest AMD Ryzen 7 7840HS processor and AMD Radeon RX 7800S graphics card, providing exceptional performance for gaming and multitasking. With 16GB of DDR5 RAM and a 1TB SSD, it offers fast storage and smooth performance. The 17.3-inch QHD+ display with a 165Hz refresh rate ensures stunning visuals and fluid gameplay. Additionally, the laptop is equipped with a large 99.9Wh battery, allowing for extended usage without frequent charging. Running on Windows 11 PRO, the MSI Cyborg A17 is a powerful and versatile machine for both work and play.",
      price: 1999,
      status: true,
      quantity: 10,
      img: "https://www.kilobaitas.lt//ImageHandler.ashx?ImageUrl=ItemImages%2fLocal%2f1222627%2fElko_1450407_976732.jpg"
    },
    {
      id: 3,
      name: "MSI Cyborg A17",
      params: "CPU: AMD Ryzen 7 7840HS, GPU: AMD Radeon RX 7800S, RAM: 16GB DDR5, Storage: 1TB SSD, Display: 17.3-inch QHD+ 165Hz, Battery: 99.9Wh, OS: Windows 11 PRO Linux killer",
      description: "The MSI Cyborg A17 is a high-performance gaming laptop designed for gamers and content creators. It features the latest AMD Ryzen 7 7840HS processor and AMD Radeon RX 7800S graphics card, providing exceptional performance for gaming and multitasking. With 16GB of DDR5 RAM and a 1TB SSD, it offers fast storage and smooth performance. The 17.3-inch QHD+ display with a 165Hz refresh rate ensures stunning visuals and fluid gameplay. Additionally, the laptop is equipped with a large 99.9Wh battery, allowing for extended usage without frequent charging. Running on Windows 11 PRO, the MSI Cyborg A17 is a powerful and versatile machine for both work and play.",
      price: 1999,
      status: true,
      quantity: 10,
      img: "https://www.kilobaitas.lt//ImageHandler.ashx?ImageUrl=ItemImages%2fLocal%2f1222627%2fElko_1450407_976732.jpg"
    },
    {
      id: 4,
      name: "MSI Cyborg A17",
      params: "CPU: AMD Ryzen 7 7840HS, GPU: AMD Radeon RX 7800S, RAM: 16GB DDR5, Storage: 1TB SSD, Display: 17.3-inch QHD+ 165Hz, Battery: 99.9Wh, OS: Windows 11 PRO Linux destroyer",
      description: "The MSI Cyborg A17 is a high-performance gaming laptop designed for gamers and content creators. It features the latest AMD Ryzen 7 7840HS processor and AMD Radeon RX 7800S graphics card, providing exceptional performance for gaming and multitasking. With 16GB of DDR5 RAM and a 1TB SSD, it offers fast storage and smooth performance. The 17.3-inch QHD+ display with a 165Hz refresh rate ensures stunning visuals and fluid gameplay. Additionally, the laptop is equipped with a large 99.9Wh battery, allowing for extended usage without frequent charging. Running on Windows 11 PRO, the MSI Cyborg A17 is a powerful and versatile machine for both work and play.",
      price: 1999,
      status: true,
      quantity: 10,
      img: "https://www.kilobaitas.lt//ImageHandler.ashx?ImageUrl=ItemImages%2fLocal%2f1222627%2fElko_1450407_976732.jpg"
    }
  );

  function statusChange(id) {
    setComp(comp => comp.map(comp => comp.id === id ? ({ ...comp, quantity: comp.quantity > 1 ? comp.quantity - 1 : comp.quantity, status: comp.quantity - 1 <= 0 ? false : true }) : comp));
  }
  // function delet(id) {
  //   setComp(comp => comp.filter(comp => comp.id !== id));
  // }
  return (
    <>
      {comp.map(comp => (
        <CompCard key={comp.id} card={comp} statusChange={statusChange}/>
      ))}
    </>
  );
}

export default App;