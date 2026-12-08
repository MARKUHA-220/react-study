import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

function ProductList(props) {
    if (props.products.length == 0) {
        return <h2 className="EmptyCatalog">Katalogas tuščias</h2>
    }

    return (
        <div className="ProductList">
            {props.products.map(product => (
                <div
                    className={product.quantity == 0 ? "ProductListFilter" : ""}
                    key={product.id}
                >
                    <ProductCard
                        product={product}
                        buyProduct={props.buyProduct}
                        restockProduct={props.restockProduct}
                        removeProduct={props.removeProduct}
                    />
                </div>
            ))}
        </div>
    )
}

export default ProductList
