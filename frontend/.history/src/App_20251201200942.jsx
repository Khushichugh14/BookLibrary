import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"


function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path={"/"} element={< />} />
        <Route path={"/add-book"} element={<AddBook />} />
        <Route path={"/login"} element={<LoginPage />} />
        <Route path={"/signup"} element={<SignupPage />} />
      </Routes>
    </>
  )
}

export default App
