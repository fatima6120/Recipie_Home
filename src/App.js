import NavBar from "./components/Nav";
import Home from "./pages/Home";
import ContactUs from "./pages/ContactUs";
import Desserts from "./pages/Desserts";
import MainDishes from "./pages/MainDishes";
import Smoothies from "./pages/Smoothies";
import RecipeDetails from "./pages/RecipeDetails";
import Footer from "./components/Footer";
import Add from "./pages/Add";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Edit from "./pages/Edit";
function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <NavBar></NavBar>
        <div className="mainC">
          <Routes>
            <Route path="" element={<Home />}></Route>
            <Route path="ContactUs" element={<ContactUs />}></Route>
            <Route path="MainDishes" element={<MainDishes />}></Route>
            <Route path="Desserts" element={<Desserts />}></Route>
            <Route path="Smoothies" element={<Smoothies />}></Route>
            <Route path="recipe/:id" element={<RecipeDetails />}></Route>
            <Route path="add" element={<Add />}></Route>
            <Route path="edit/:id" element={<Edit />}></Route>
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
