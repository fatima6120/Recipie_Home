import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../style/RecipeDetails.css";

const RecipeDetails = ({ currentUser }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`/recipes/${id}`);
        setRecipe(res.data);
      } catch (err) {
        console.log(err);
        setError("Recipe not found.");
      }
    };
    fetchRecipe();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this recipe?")) return;
    try {
      await axios.delete(`/recipes/${id}`, {
        headers: { Authorization: currentUser.token },
      });
      navigate("/");
    } catch (err) {
      console.log(err);
      setError("Something went wrong! The recipe was not deleted.");
    }
  };

  if (error) return <h2 className="recipe-message">{error}</h2>;
  if (!recipe) return <h2 className="recipe-message">Loading...</h2>;

  const canChange =
    currentUser &&
    (currentUser.role === "admin" || currentUser.id === recipe.UserID);

  return (
    <div className="recipe">
      <img src={recipe.Image} alt={recipe.Title} />
      <div className="recipe-body">
        <h1>{recipe.Title}</h1>
        <p>{recipe.Description}</p>
        <p className="recipe-info">
          {recipe.CategoryName} · {recipe.PrepTime} minutes
        </p>

        <div className="recipe-columns">
          <div>
            <h2>Ingredients</h2>
            <ul>
              {recipe.Ingredients.split("\n").map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Steps</h2>
            <ol>
              {recipe.Steps.split("\n").map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ol>
          </div>
        </div>

        {canChange && (
          <div className="recipe-buttons">
            <Link to={`/edit/${id}`}>Edit</Link>
            <button onClick={handleDelete}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetails;
