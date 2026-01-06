import HoldBlock from "./components/HoldBlock"
import QueueBlock from "./components/QueueBlock"
import GridLayout from "./components/GridLayout"
import Progress from "./components/Progress"
import './App.css'

function App() {
  return (
    <>
      <div className="content"> 
        <div className="left-content">
        < HoldBlock /> < Progress /> 
        </div>
        < GridLayout /> 
        < QueueBlock />
      </div>
    </>
  )
}

export default App
