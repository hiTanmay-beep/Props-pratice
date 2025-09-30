import TravelCard from './component/TravelCard'
import Navbar from './component/Navbar'
import data from './data'

function App() {
  const travelCards = data.map(item => {
    return <TravelCard key={item.id} {...item} />
  })

  return (
    <div>
      <Navbar />
      {travelCards}
    </div>
  )
}

export default App
