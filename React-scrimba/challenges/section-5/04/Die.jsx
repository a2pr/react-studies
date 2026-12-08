export default function Die(prop) {
    return (
        <button className={prop.isHeld ? 'dice-rolled' : ''} onClick={() => prop.onClick(prop.id)}>{prop.value}</button>
    )
}