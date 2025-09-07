import './CardsView.css';
import ShopCard from '../ShopCard/ShopCard';

function CardsView({ cards }) {
    return (
        <div className="cards-wrapper">
            {cards.map((card, cardIndex) => (
                <ShopCard card={card} key={cardIndex}/>
            ))}
        </div>
    )
}

export default CardsView;
