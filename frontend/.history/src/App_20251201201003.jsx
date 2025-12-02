import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import Addbook from "./pages/Addbook"


function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path={"/"} element={<HomePage />} />
        <Route path={"/add-book"} element={<Addbook />} />
        <Route path={"/login"} element={<Lo
        
        />} />
        <Route path={"/signup"} element={<SignupPage />} />
      </Routes>
    </>
  )
}

export default App
