import Header from './components/layout/Header'
import ItemListContainer from './components/products/ItemListContainer'

function App() {
  return ( 
    <>
        <Header />
        <main className="max-w-6xl mx-auto px-4 md:px-6">
          <ItemListContainer greeting="¡Le damos la bienvenida a nuestra Pizzería La Rinconada!"/>
        </main>
    </>
  )
}

export default App