import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Cards";

const RecipeList = ({ category }) => {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/recipes/category/${category}`,
        );
        setRecipes(res.data);
      } catch (err) {
        console.log(err);
        setError("Cannot load the recipes. Please try again.");
      }
    };
    fetchRecipes();
  }, [category]);

  return (
    <div className="categories-cards">
      {error && <p>{error}</p>}
      {recipes.map((recipe) => (
        <Card
          key={recipe.RecipeID}
          title={recipe.Title}
          description={recipe.Description}
          image={recipe.Image}
          link={`/recipe/${recipe.RecipeID}`}
        />
      ))}
    </div>
  );
};

export default RecipeList;
