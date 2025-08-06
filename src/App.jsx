import Garage, { Car } from "./props/Properties";
import ButtonEvent from "./events/ButtonEvent";

function App () {
  return (
    <div className="App">
      <Garage />
      <Car brand={{ name: "Toyota", model: "Corolla" }} />
      <ButtonEvent />
    </div>
  )
}
export default App;