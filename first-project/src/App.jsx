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
import './App.css'

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "RimWorld",
      price: 25,
      quantity: 5,
      image: Rim
    },
    {
      id: 2,
      name: "Deus Ex",
      price: 19.99,
      quantity: 0,
      image: DeusEx
    },
    {
      id: 3,
      name: "Factorio",
      price: 9.99,
      quantity: 8,
      image: Factorio
    },
    {
      id: 4,
      name: "Kerbal Space Program",
      price: 39.99,
      quantity: 3,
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
      price: 9.99,
      quantity: 2,
      image: Stellaris
    },
    {
      id: 7,
      name: "Terraria",
      price: 9.99,
      quantity: 2,
      image: Terraria
    },
    {
      id: 8,
      name: "Kenshi",
      price: 9.99,
      quantity: 2,
      image: Kenshi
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
        <h1>Game Store</h1>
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