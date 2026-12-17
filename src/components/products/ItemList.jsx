import Item from "./Item"

function ItemList() {
    return (
        <div className="list">
            <Item nombre="Muzzarella" descripcion="Salsa de tomates peritas, queso muzzarella y orégano" precio="15.000" />
            <Item nombre="Margarita" descripcion="Salsa de tomates peritas, queso fior di latte, aceite de oliva y albahaca fresca" precio="17.000" />
            <Item nombre="Muzza y Jamón" descripcion="Salsa de tomates peritas, queso muzzarella, jamón cocido y orégano" precio="19.000" />
        </div>
    )
}

export default ItemList