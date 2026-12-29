import React from "react";
import "../style/Desserts.css";
import RecipeList from "../components/RecipeList";

const Desserts = () => {
  return (
    <>
      <div className="DesWlcm">
        <h2>Ready for sweetness overdose?</h2>
        <p>A recipe Full of Love .. and a bit of sugar!</p>
      </div>
      <RecipeList category="Desserts" />
      <div className="soon">
        <h3>More recipes coming soon..</h3>
      </div>
    </>
  );
};

export default Desserts;
