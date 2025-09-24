import SafetyMap from "./components/SafetyMap";
import SOSButton from"./components/SOSButton"; // Import the button
import './App.css';

function App() {
  return (
    <div className="App">
      <SafetyMap />
      <SOSButton /> {/* Add the button here */}
    </div>
  );
}

export default App;