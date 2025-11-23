
import React, { useContext, useEffect } from "react";
import { AppContext } from "../context/App_Context.jsx";
import FetchRecipeById from "./FetchRecipeById";

const Saved = () => {
  const { savedRecipe, getSavedRecipeById, user } = useContext(AppContext);

 
  useEffect(() => {
    if (user && user._id) {
      getSavedRecipeById(user._id).catch((err) => {
        console.error("Failed to refresh saved recipes:", err);
      });
    } else {
    
    }
  
  }, [user]);

  if (!savedRecipe || savedRecipe.length === 0) {
    return (
      <div className="container text-center my-4">
        <h4>No saved recipes yet.</h4>
      </div>
    );
  }

  return (
    <div>
      <div className="row container mx-auto my-3">
        {savedRecipe.map((data) => {
          
          const nested = data?.recipe;
          let recipeId = null;

          if (typeof nested === "string") recipeId = nested;
          else if (nested && typeof nested === "object") recipeId = nested._id;
          else if (data && data._id) recipeId = data._id;

          if (!recipeId) {
            console.warn("Skipping saved item without recipe id:", data);
            return null;
          }

          return (
            <div className="col-md-3 my-3" key={recipeId}>
              <FetchRecipeById id={recipeId} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Saved;
