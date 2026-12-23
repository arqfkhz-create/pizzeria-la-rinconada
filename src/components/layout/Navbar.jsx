import { useState } from 'react'
import { TiThMenu, TiTimes } from 'react-icons/ti'
import CartWidget from './CartWidget'

function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false)

    const toggleMenu = () => {
        setMenuAbierto((prev) => !prev);
    }

    return (
        <nav className="bg-red-700 text-white">
            <div className="max-w-6xl mx-auto px-4 py-3 md:px-6 md:py-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <h1 className="text-xl md:text-2xl font-bold text-center md:text-left">Pizzería La Rinconada</h1>

                {/* Menú computadora: no se muestra en celular */}
                <ul className="hidden md:flex items-center gap-6">
                    <li>Pizzas</li>
                    <li>Empanadas</li>
                    <li>Combos</li>
                    <li>Bebidas</li>
                </ul>

                {/* Carrito y botón ☰ (el botón no se muestra en computadora) */}
                <div className="flex items-center justify-between md:justify-end gap-4">
                    <CartWidget cantidad={3} />
                    <button onClick={toggleMenu} className="md:hidden text-2xl">
                        {menuAbierto ? <TiTimes /> : <TiThMenu />}
                    </button>
                </div>
            </div>

            {/* Menú celular */}
            <div className={menuAbierto ? "md:hidden px-4 pb-4" : "hidden"}>
                <ul className="flex flex-col items-center gap-3">
                    <li>Pizzas</li>
                    <li>Empanadas</li>
                    <li>Combos</li>
                    <li>Bebidas</li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar

