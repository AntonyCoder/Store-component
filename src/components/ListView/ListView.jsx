import './ListView.css';
import ShopItem from '../ShopItem/ShopItem';

function ListView({ items }) {
    return (
        <div className="list-wrapper">
            {items.map((item, itemIndex) => (
                <ShopItem item={item} key={itemIndex}/>
            ))}
        </div>
    )
}

export default ListView;
