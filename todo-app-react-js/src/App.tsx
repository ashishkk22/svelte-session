import { Toaster } from 'react-hot-toast'
import './App.css'
import TodoContainer from './components/TodoContainer'

function App() {

  return (
    <><TodoContainer />
      <Toaster position="top-center" /></>
  )
}

export default App
