import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

function ProductList(props) {
    if (props.products.length == 0) {
        return <h2 className="EmptyCatalog">Katalogas tuščias</h2>
    }

    return (
        <div className="ProductList">
            {props.products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    buyProduct={props.buyProduct}
                    restockProduct={props.restockProduct}
                    removeProduct={props.removeProduct}
                />
            ))}
        </div>
    )
}

export default ProductList
