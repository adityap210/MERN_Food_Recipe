import React, { useContext } from "react";
import { AppContext } from "../context/App_Context";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  const navigate = useNavigate();
  const { recipe, savedRecipeById } = useContext(AppContext);

  
  const handleSave = async (id) => {
    try {
      const result = await savedRecipeById(id);
      toast.success(result.data.message, {
        position: "top-right",
        autoClose: 1000,
        theme: "dark",
        transition: Bounce,
      });
    } catch (err) {
      console.log("Error while saving:", err);
      toast.error("Please login to save recipes!", {
        position: "top-right",
        autoClose: 1000,
        theme: "dark",
        transition: Bounce,
      });
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="text-center mx-auto" style={{ width: "1200px" }}>
        <div className="row d-flex justify-content-center align-items-center">
          {}
          {recipe.map((item) => (
            <div key={item._id} className="col-md-3 my-3">
              <div
                className="card bg-dark text-light"
                style={{ width: "18rem", border: "2px solid yellow" }}
              >
                <div className="d-flex justify-content-center align-items-center p-3">
                  <img
                    src={item.imgurl || "https://via.placeholder.com/200?text=No+Image"}
                    alt={item.title}
                    style={{
                      width: "200px",
                      height: "200px",
                      borderRadius: "10px",
                      border: "2px solid yellow",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <div className="my-3">
                    <button
                      className="btn btn-primary mx-2"
                      onClick={() => handleSave(item._id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-warning mx-2"
                      onClick={() => navigate(`/${item._id}`)}
                    >
                      View More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {recipe.length === 0 && (
            <h4 className="text-light mt-5">No recipes found</h4>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
