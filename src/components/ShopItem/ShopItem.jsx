import './ShopItem.css'

function ShopItem({ item }) {
    const { name, color, price, img } = item;
    return (
        <div className="item">
            <img src={img} alt="item-image" className="item-image" />
            <h1 className="item-name">{name}</h1>
            <p className="item-color">{color}</p>
            <p className="item-price">${price}</p>
            <button className="item-button">Add to cart</button>
        </div>
    )
}

export default ShopItem;
