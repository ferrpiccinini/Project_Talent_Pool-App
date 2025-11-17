import "./index.css"
import Header from "./components/header"
import Board from "./components/board"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div>
      <Header/>
      <main>
        <ToastContainer />
        <Board />
      </main>
    </div>
  )
}

export default App