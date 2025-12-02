import Navbar from "./components/Navbar"

function App() {

  return (
    <>
      <Navbar/>
      <R>
        <Route path={"/"} element={<Homepage />} />
        <Route path={"/add-book"} element={<AddBook />} />
        <Route path={"/login"} element={<LoginPage />} />
        <Route path={"/signup"} element={<SignupPage />} />
      </R>
    </>
  )
}

export default App
