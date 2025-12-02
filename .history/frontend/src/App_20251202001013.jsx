
import { Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore";
import { useEffect } from "react";
import RedirectAuthenticatedUser from "./providers/RedirectAuthenticatedUsers";
import AddBook from "./pages/AddBook";
import RedirectUnauthenticatedUser from "./providers/RedirectUnauthenticatedUsers";
import Bookpage from "./pages/Bookpage";
import SearchPage from "./pages/SearchPage";
import UpdateBook from "./pages/UpdateBook";

function App() {
  const { fetchUser, fetchingUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (fetchingUser) {
    return <p>Loading...</p>;
  }
  return (
    <>
      <Toaster />
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route
          path="/signup"
          element={
            <RedirectAuthenticatedUser>
              <SignupPage />
            </RedirectAuthenticatedUser>
          }
        />
        <Route
          path="/login"
          element={
            <RedirectAuthenticatedUser>
              <LoginPage />
            </RedirectAuthenticatedUser>
          }
        />

        <Route
          path="/add-book"
          element={
            <RedirectUnauthenticatedUser>
              <AddBook />
            </RedirectUnauthenticatedUser>
          }
        />

        <Route path="/book/:id" element={<Bookpage />} />
        <Route
          path="/book/:id/update"
          element={
            <RedirectUnauthenticatedUser>
              <UpdateBook />
            </RedirectUnauthenticatedUser>
          }
        />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
