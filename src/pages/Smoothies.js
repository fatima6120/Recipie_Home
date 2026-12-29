import React from "react";
import "../style/Smoothies.css";
import RecipeList from "../components/RecipeList";

const Smoothies = () => {
  return (
    <>
      <div className="SmoWlcm">
        <h2>Refreshing and addicting? .. Yes!</h2>
        <p>Refreshing and eye pleasing</p>
      </div>
      <RecipeList category="Smoothies" />
      <div className="soon">
        <h3>More recipes coming soon..</h3>
      </div>
    </>
  );
};

export default Smoothies;
