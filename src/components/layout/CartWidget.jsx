import { TiShoppingCart } from "react-icons/ti";

function CartWidget({ cantidad }){
    return (
        <div className="relative">
            <TiShoppingCart className="text-2xl"/>
            <span className="absolute -top-2 -right-3 bg-white text-red-700 text-xs font-bold rounded-full w-5 h-5 flex items-center        justify-center">{cantidad}
            </span>
        </div>
    )
}

export default CartWidget