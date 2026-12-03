import './ProductCard.css'

function ProductCard(props) {
    const { product } = props
    return (
        <div className="ProductCard">
            <img src={product.image} alt={product.name} className="ProductImage"/>
            <div className={`ProductInfo ${product.quantity == 0 ? 'Sold' : ''}`}>
                <h2>{product.name}</h2>
                <p className="Price">
                    Kaina: {product.price} €
                </p>

                <p className="Quantity">
                    Liko: {product.quantity}
                </p>

                {product.quantity == 0 && (
                    <h3 className="SoldOutLabel">Išparduota</h3>
                )}

                <div className="ProductButtons">
                    <button className="BuyButton" onClick={() => props.buyProduct(product.id)} disabled={product.quantity === 0}>
                        Pirkti
                    </button>
                    <button className="RestockButton" onClick={() => props.restockProduct(product.id)}>
                        Papildyti
                    </button>
                    <button className="RemoveButton" onClick={() => props.removeProduct(product.id)}>
                        Pašalinti
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard;
