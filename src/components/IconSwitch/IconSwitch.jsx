import './IconSwitch.css';

function IconSwitch({ icon, onSwitch }) {
    return (
        <span
            onClick={onSwitch}
            className="material-icons">
            {icon}
        </span>
    )
}

export default IconSwitch;