export default function ShopProductCard({ product }) {
    const { name, price, salePrice, discount, imageUrl, stock } = product 
    const colors = product.colors || []

    function handleImageClick() {
        console.log("Kliknut proizvod:", product.id)
    }

    return (
        <article className="shopCard">
            <div className="shopCard--imageWrap" onClick={handleImageClick}>
                <img className="shopCard--image" src={imageUrl} alt={name} />
                {stock === 0 && <span className="shopCard--soldOut">Sold out</span>}
            </div>
            <h3 className="shopCard--name">{name}</h3>
            <p className="shopCard--price">
                ${salePrice.toFixed(2)}
                {discount > 0 && (
                    <span className="shopCard--oldPrice">${price.toFixed(2)}</span>
                )}
            </p>
            <div className="shopCard--colors">
                {colors.map(color => (
                    <span 
                        key={color}
                        className="shopCard--swatch"
                        style={{ backgroundColor: color }}
                    />
                ))}
            </div>
        </article>
    )
}