import { useState } from "react"
import "./App.css";
import CompCard from './componets/CompCard/CompCard'


function App() {
  const [comp, setComp] = useState({
    name: "MSI Cyborg A17",
    params: "CPU: AMD Ryzen 7 7840HS, GPU: AMD Radeon RX 7800S, RAM: 16GB DDR5, Storage: 1TB SSD, Display: 17.3-inch QHD+ 165Hz, Battery: 99.9Wh, OS: Windows 11 PRO Linux killer",
    description: "The MSI Cyborg A17 is a high-performance gaming laptop designed for gamers and content creators. It features the latest AMD Ryzen 7 7840HS processor and AMD Radeon RX 7800S graphics card, providing exceptional performance for gaming and multitasking. With 16GB of DDR5 RAM and a 1TB SSD, it offers fast storage and smooth performance. The 17.3-inch QHD+ display with a 165Hz refresh rate ensures stunning visuals and fluid gameplay. Additionally, the laptop is equipped with a large 99.9Wh battery, allowing for extended usage without frequent charging. Running on Windows 11 PRO, the MSI Cyborg A17 is a powerful and versatile machine for both work and play.",
    price: 1999,
    status: true,
    img: "https://www.kilobaitas.lt//ImageHandler.ashx?ImageUrl=ItemImages%2fLocal%2f1222627%2fElko_1450407_976732.jpg"
  })

  function statusChange() {
    console.log("test");
    setComp({ ...comp, status: !comp.status });
  }
  
  return (
    <>
      <CompCard card={comp} statusChange={statusChange} />
    </>
  );
}
export default App;