import NavBar from "./components/Nav";
import Home from "./pages/Home";
import ContactUs from "./pages/ContactUs";
import Desserts from "./pages/Desserts";
import MainDishes from "./pages/MainDishes";
import Smoothies from "./pages/Smoothies";
import RecipeDetails from "./pages/RecipeDetails";
import Footer from "./components/Footer";
import Add from "./pages/Add";
import { HashRouter, Route, Routes } from "react-router-dom";
import Edit from "./pages/Edit";

import { useState } from "react";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

function App() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")),
  );
  return (
    <div className="app">
      <HashRouter>
        <NavBar
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
        ></NavBar>
        <div className="mainC">
          <Routes>
            <Route path="" element={<Home />}></Route>
            <Route path="ContactUs" element={<ContactUs />}></Route>
            <Route path="MainDishes" element={<MainDishes />}></Route>
            <Route path="Desserts" element={<Desserts />}></Route>
            <Route path="Smoothies" element={<Smoothies />}></Route>
            <Route
              path="recipe/:id"
              element={<RecipeDetails currentUser={currentUser} />}
            ></Route>
            <Route
              path="add"
              element={<Add currentUser={currentUser} />}
            ></Route>
            <Route
              path="edit/:id"
              element={<Edit currentUser={currentUser} />}
            ></Route>
            <Route path="signup" element={<Signup />}></Route>
            <Route
              path="login"
              element={<Login setCurrentUser={setCurrentUser} />}
            ></Route>
          </Routes>
          <Footer />
        </div>
      </HashRouter>
    </div>
  );
}

export default App;
