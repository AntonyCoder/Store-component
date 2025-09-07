import './ShopCard.css'

function ShopCard({ card }) {
    const { name, color, price, img } = card;
    return (
        <div className="card">
            <img src={img} alt="card-image" className="card-image" />
            <div className="card-info">
                <h1 className="card-name">{name}</h1>
                <p className="card-color">{color}</p>
                <div className="card-footer">
                    <p className="card-price">${price}</p>
                    <button className="card-button">Add to cart</button>
                </div>
            </div>
        </div>
    )
}

export default ShopCard;
