import ShopProductCard from "./ShopProductCard";

export default function ProductGrid({ products }) {
    return (
        <div className="productGrid">
            {products.map(product => (
                <ShopProductCard key={product.id} product={product}/>
            ))}
        </div>
    )
}