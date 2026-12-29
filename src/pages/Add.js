import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../style/contact.css";

const Add = ({ currentUser }) => {
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState({
    title: "",
    description: "",
    categoryId: "",
    prepTime: "",
    image: "",
    ingredients: "",
    steps: "",
  });
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("/categories");
        setCategories(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setRecipe((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/recipes", recipe, {
        headers: { Authorization: currentUser.token },
      });
      navigate(`/recipe/${res.data.insertId}`);
    } catch (err) {
      console.log(err);
      setError("Something went wrong! Check the fields and try again.");
    }
  };

  return (
    <div className="contact-page">
      <h1>Add a Recipe</h1>

      <form id="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            placeholder="Recipe title"
            value={recipe.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            name="description"
            placeholder="Short description"
            value={recipe.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="categoryId"
            value={recipe.categoryId}
            onChange={handleChange}
          >
            <option value="">-- Select a category --</option>
            {categories.map((c) => (
              <option key={c.CategoryID} value={c.CategoryID}>
                {c.CategoryName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Time (minutes)</label>
          <input
            type="number"
            name="prepTime"
            placeholder="e.g. 30"
            value={recipe.prepTime}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Image link</label>
          <input
            type="text"
            name="image"
            placeholder="https://..."
            value={recipe.image}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Ingredients (one on each line)</label>
          <textarea
            name="ingredients"
            value={recipe.ingredients}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Steps (one on each line)</label>
          <textarea name="steps" value={recipe.steps} onChange={handleChange} />
        </div>

        <button type="submit">Add Recipe</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default Add;
