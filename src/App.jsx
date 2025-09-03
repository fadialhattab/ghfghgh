import './App.css'


function App() {
  const planets = [
    { name: "Mars", isGasPlanet: false },
    { name: "Earth", isGasPlanet: false },
    { name: "Jupiter", isGasPlanet: true },
    { name: "Venus", isGasPlanet: false },
    { name: "Neptune", isGasPlanet: true },
    { name: "Uranus", isGasPlanet: true },
  ]
  // const result = planets.filter((x) => x.isGasPlanet == true)
  // const newarr = planets.map((x) => x.isGasPlanet && <p>{x.name}</p>)
const newarr = planets.map((x) => x.isGasPlanet ? <p style={{color:'red'}}>{x.name}</p>:<p>{x.name}</p>)
  return (
    <>
      {newarr}
    </>
  )
}
export default App
