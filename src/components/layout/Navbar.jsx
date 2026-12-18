import CartWidget from './CartWidget'

function Navbar() {
    return (
        <nav className="flex align-center justify-between py-4 bg-red-700 text-white">
            <h1 className="text-2xl font-bold">Pizzería La Rinconada</h1>
            
            <ul className="flex items-center gap-6">
                <li>Pizzas</li>
                <li>Empandas</li>
                <li>Combos</li>
                <li>Bebidas</li>
                <li>                        
                    <CartWidget />
                </li>
            </ul>
        </nav>
    )
}

export default Navbar

