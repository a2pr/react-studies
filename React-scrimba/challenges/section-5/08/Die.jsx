export default function Die(prop) {
    const styles = {
        backgroundColor: prop.isHeld ? '#59E391' : 'white'
    }
    return (
        <button aria-label={`Die with a value ${prop.value}, ${prop.isHeld ? "held" : "not held"}`}
                aria-pressed={prop.isHeld} style={styles} onClick={() => prop.onClick(prop.id)}>{prop.value}</button>
    )
}