import Item from "./Item"

function Itemlist() {
    return (
        <div className="list">
            <Item nombre="Muzzarella" descripcion="Salsa tomates peritas, queso muzzarella y oregano" precio={15.000}/>
            <Item nombre="Margarita" descripcion="Salsa tomates peritas, queso fior di latte, aceite de oliva y albahaca fresca" precio={17.000}/>
            <Item nombre="Muzza y Jamon" descripcion="Salsa tomates peritas, queso muzzarella, jamon cocido y oregano" precio={19.000}/>
        </div>
    )
}