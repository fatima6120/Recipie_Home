import React from "react";
import "../style/MainDish.css";
import RecipeList from "../components/RecipeList";

const MainDishes = () => {
  return (
    <>
      <div className="MainWlcm">
        <h2>It's All about The Main Dish!</h2>
        <p>A recipe Full of Love</p>
      </div>
      <RecipeList category="Main Dishes" />
      <div className="soon">
        <h3>More recipes coming soon..</h3>
      </div>
    </>
  );
};

export default MainDishes;
