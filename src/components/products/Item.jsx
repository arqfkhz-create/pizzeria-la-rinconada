import { useState } from "react"


function Item ({nombre, descripcion, precio}) {
    const [cantidad, setCantidad] = useState(0) //estado inicial
    const [esFavorito, setEsFavorito] = useState(false)

    const handleSumar = () => {
        setCantidad((prev) => prev + 1)

    }
    const handleRestar = () => {
        setCantidad((prev) => (prev > 0 ? prev - 1 : 0))
    }

    const toggleFavorito = () =>  {
        setEsFavorito((prev) => !prev)
    }

    return (

        <div className = "card">
            <h3>{nombre}</h3>
            <p>{descripcion}</p>
            <p>${precio}</p>

            <button
                className={esFavorito ? "fav fav-activo" : "fav"}
                onClick={toggleFavorite}>♥
            </button>

            <div className = "contador">
                <button onClick = {handleRestar}>-</button>
                <span>{cantidad}</span>
                <button onClick = {handleSumar}>+</button>
            </div>
        </div>

    )
}

export default Item