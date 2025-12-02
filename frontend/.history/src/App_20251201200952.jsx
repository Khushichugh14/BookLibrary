import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"


function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path={"/"} element={<HomePage />} />
        <Route path={"/add-book"} element={<A />} />
        <Route path={"/login"} element={<LoginPage />} />
        <Route path={"/signup"} element={<SignupPage />} />
      </Routes>
    </>
  )
}

export default App
