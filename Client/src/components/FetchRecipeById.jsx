import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/App_Context";
import { Link, useLocation } from "react-router-dom";

const FetchRecipeById = ({ id }) => {
  const location = useLocation();
  const { getRecipeById } = useContext(AppContext);
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    
    if (!id) return;

    const fetchData = async () => {
      try {
        const res = await getRecipeById(id);
        setRecipe(res.data.recipe);
      } catch (err) {
        console.log("Error fetching recipe:", err);
      }
    };

    fetchData();
  }, [id, getRecipeById]);

  
  if (!recipe) {
    return (
      <div className="text-center my-5 text-light">
        <h4>Loading...</h4>
      </div>
    );
  }

  return (
    <div className="text-center">
      <div
        className="text-center"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <div className="d-flex justify-content-center align-items-center p-3">
          <img
            src={recipe.imgurl || "https://via.placeholder.com/200?text=No+Image"}
            alt={recipe.title}
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "10px",
              border: "2px solid yellow",
              objectFit: "cover",
            }}
          />
        </div>
        <h3>{recipe.title}</h3>
      </div>

      {location.pathname !== "/saved" && (
        <>
          <div
            className="container my-3"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "2rem",
            }}
          >
            <div className="left text-start">
              <h5>{recipe.ing1} - {recipe.qty1}</h5>
              <h5>{recipe.ing2} - {recipe.qty2}</h5>
              <h5>{recipe.ing3} - {recipe.qty3}</h5>
              <h5>{recipe.ing4} - {recipe.qty4}</h5>
            </div>
            <div className="right" style={{ maxWidth: "500px" }}>
              <p>{recipe.ist}</p>
            </div>
          </div>

          <Link to={"/"} className="btn btn-warning my-4">
            Back to Home
          </Link>
        </>
      )}
    </div>
  );
};

export default FetchRecipeById;
