import { useState } from "react";
import IconSwitch from "../IconSwitch/IconSwitch";
import CardsView from "../CardsView/CardsView";
import { products } from "./cards";
import ListView from "../ListView/ListView";
import './Store.css';

function Store() {
    const [icon, setIcon] = useState('view_list');

    function handleSwitch() {
        setIcon(prev => prev === 'view_list' ? 'view_module' : 'view_list');
    }

    return (
        <div className="store">
            <IconSwitch icon={icon} onSwitch={handleSwitch} />
            {icon === 'view_list' ? (
                <ListView items={products} />
            ) : (
                <CardsView cards={products} />
            )}
        </div>
    )
}

export default Store;