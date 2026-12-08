import { useState } from 'react'
import Header from './componets/Header/Header'
import ProductList from './componets/ProductList/ProductList'
import Rim from '/assets/Rim.png'
import DeusEx from '/assets/Deus.png'
import Factorio from '/assets/Fact.png'
import KSP from '/assets/KSP.png'
import FNW from '/assets/FNW.png'
import Stellaris from '/assets/Stell.png'
import Terraria from '/assets/Terr.png'
import Kenshi from '/assets/Ken.png'
import Baro from '/assets/Baro.png'
import Gmod from '/assets/Gmod.png'
import Disco from '/assets/Disco.png'
import WH40k from '/assets/WH40k.png'
import Nazi from '/assets/Nazi.png'
import FH from '/assets/FH.png'
import Retro from '/assets/Retro.png'
import './App.css'

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "RimWorld",
      price: 31.99,
      quantity: 5,
      image: Rim
    },
    {
      id: 2,
      name: "Deus Ex",
      price: 6.99,
      quantity: 0,
      image: DeusEx
    },
    {
      id: 3,
      name: "Factorio",
      price: 32,
      quantity: 8,
      image: Factorio
    },
    {
      id: 4,
      name: "Kerbal Space Program",
      price: 36.99,
      quantity: 8,
      image: KSP
    },
    {
      id: 5,
      name: "Fallout: New Vegas",
      price: 9.99,
      quantity: 2,
      image: FNW
    },
    {
      id: 6,
      name: "Stellaris",
      price: 49.99,
      quantity: 12,
      image: Stellaris
    },
    {
      id: 7,
      name: "Terraria",
      price: 32,
      quantity: 4,
      image: Terraria
    },
    {
      id: 8,
      name: "Kenshi",
      price: 26.99,
      quantity: 10,
      image: Kenshi
    },
    {
      id: 9,
      name: "Barotrauma",
      price: 34.99,
      quantity: 0,
      image: Baro
    },
    {
      id: 10,
      name: "Garry's Mod",
      price: 9.99,
      quantity: 15,
      image: Gmod
    },
    {
      id: 11,
      name: "Disco Elysium",
      price: 37.99,
      quantity: 0,
      image: Disco
    },
    {
      id: 11,
      name: "Warhammer 40,000: Boltgun",
      price: 21.99,
      quantity: 1,
      image: WH40k
    },
    {
      id: 11,
      name: "Wolfenstein: The New Order",
      price: 19.99,
      quantity: 0,
      image: Nazi
    },
    {
      id: 11,
      name: "Fear & Hunger",
      price: 6.59,
      quantity: 6,
      image: FH
    }
  ])

  function buyProduct(productId) {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id == productId && product.quantity > 0
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
    )
  }

  function restockProduct(productId) {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id == productId
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    )
  }

  function removeProduct(productId) {
    setProducts(prevProducts =>
      prevProducts.filter(product => product.id != productId)
    )
  }

  const totalProducts = products.length
  const availableProducts = products.filter(product => product.quantity > 0).length

  return (
    <div className="App">
      <Header />
      <main>
        <div className="retroimg">
          {/* <img src="/assets/Retro.png" alt="Retro" className="Retro" /> */}
          <div className="Worl">
            <div className="Worldimg">
              <h1>Game ON</h1>
            </div>
            <h1>Kitas Tavo nuotykis</h1>
            <h2>Atrask. Žasisk. Kartok</h2>
          </div>
        </div>
        <h2>Žaidimu katalogas</h2>
        <div className="Summary">
          <h3>Products in catalog: {totalProducts}</h3>
          <h3>Available products: {availableProducts}</h3>
        </div>
        <ProductList
          products={products}
          buyProduct={buyProduct}
          restockProduct={restockProduct}
          removeProduct={removeProduct}
        />
      </main>
    </div>
  )
}

export default App