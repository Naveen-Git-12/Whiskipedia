import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ChatBox from "./ChatBox";


function Instructions() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [servings, setServings] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
   const [showChat, setShowChat] = useState(false);
  const fetchRecipeDetails = async (servingsValue) => {  
    try {
      let url = `http://127.0.0.1:5000/api/recipe/${id}`;
      if (servingsValue) {
        url += `?servings=${servingsValue}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setRecipe(data);
      setLoading(false);
      setCompletedSteps([]);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipeDetails();
  }, [id]);

  const toggleStep = (index) => {
    setCompletedSteps((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <h3>Loading recipe details...</h3>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <h3>Recipe not found</h3>
      </div>
    );
  }

  return (
    <section className="py-5" style={{ backgroundColor: "#fffaf2", minHeight: "100vh" }}>
      <div className="container">
        {/* 🔙 Back Button */}
        <button
          className="btn mb-4"
          style={{
            backgroundColor: "#A0522D",
            color: "#fff",
            fontWeight: "bold",
            borderRadius: "10px",
            padding: "10px 20px",
          }}
          onClick={() => navigate("/recipes")}
        >
          ← Back to Recipes
        </button>

        {/* Title */}
        <h2 className="text-center mb-4" style={{ fontWeight: "bold", color: "#D2691E" }}>
          {recipe.title}
        </h2>

        {/* Recipe Image */}
        <div className="text-center mb-5">
          <img
            src={recipe.image}
            alt={recipe.title}
            style={{
              borderRadius: "20px",
              maxWidth: "100%",
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            }}
          />
        </div>

        {/* Servings Input */}
        <div className="d-flex justify-content-center mb-4">
          <input
            type="number"
            min="1"
            placeholder={`Servings (default ${recipe.originalServings})`}
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            className="form-control w-25 me-3"
          />
          <button
            className="btn"
            style={{
              backgroundColor: "#D2691E",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "10px",
              padding: "10px 20px",
            }}
            onClick={() => fetchRecipeDetails(servings)}
          >
            Go
          </button>
        </div>

        {/* Ingredients */}
        <div className="mb-5">
          <h4 style={{ fontWeight: "bold", color: "#8B4513" }}>
            Ingredients (for {recipe.requestedServings} servings)
          </h4>
          <ul className="list-group mt-3">
            {recipe.ingredients.map((ing, index) => (
              <li
                key={index}
                className="list-group-item"
                style={{
                  borderRadius: "10px",
                  marginBottom: "10px",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                }}
              >
                {ing.amount} {ing.unit} {ing.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div>
          <h4 style={{ fontWeight: "bold", color: "#8B4513" }}>Instructions</h4>
          <ol className="list-group list-group-numbered mt-3">
            {recipe.instructions.map((step, index) => (
              <li
                key={index}
                className="list-group-item d-flex align-items-center"
                onClick={() => toggleStep(index)}
                style={{
                  borderRadius: "10px",
                  marginBottom: "10px",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  backgroundColor: completedSteps.includes(index) ? "#f5e0c3" : "#fff",
                  color: completedSteps.includes(index) ? "#8B4513" : "#000",
                  textDecoration: completedSteps.includes(index) ? "line-through" : "none",
                  transition: "all 0.3s ease",
                }}
              >
                {completedSteps.includes(index) ? "✅ " : "⬜ "} {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Finish Button */}
        <div className="text-center mt-5">
          <button
            className="btn"
            style={{
              backgroundColor: "#A0522D",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "12px",
              padding: "12px 30px",
              fontSize: "1.2rem",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            }}
            onClick={() => setShowPopup(true)}
          >
            🎉 Finish
          </button>
        </div>

        {/* Popup Modal */}
        {showPopup && (
          <div
            className="d-flex justify-content-center align-items-center"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.6)",
              zIndex: 1000,
            }}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: "20px",
                padding: "30px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                width: "400px",
              }}
            >
              <h3 style={{ color: "#A0522D", fontWeight: "bold" }}>Wohoooo 🎉</h3>
              <p style={{ fontSize: "1.1rem", marginBottom: "20px" }}>
                Recipe Completed!
              </p>
              <img
                src={recipe.image}
                alt={recipe.title}
                style={{
                  borderRadius: "15px",
                  maxWidth: "100%",
                  marginBottom: "20px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
                }}
              />
              <div className="d-flex justify-content-around">
                <button
                                  className="btn"
                                  style={{
                                      backgroundColor: "#D2691E",
                                      color: "#fff",
                                      fontWeight: "bold",
                                      borderRadius: "10px",
                                      padding: "10px 20px",
                                  }}
                                  onClick={() => setShowPopup(false) || setShowChat(true)} // Close popup & open chat
                              >
                                  Ask Any Doubts
                              </button>

                             <button
                                  className="btn"
                                  style={{
                                      backgroundColor: "#A0522D",
                                      color: "#fff",
                                      fontWeight: "bold",
                                      borderRadius: "10px",
                                      padding: "10px 20px",
                                  }}
                                  onClick={() => setShowPopup(false)}  // ✅ just closes popup
                              >
                                  Go Back
                              </button>
              </div>
            </div>
          </div>
        )}
         {showChat && <ChatBox onClose={() => setShowChat(false)} />}
      </div>
    </section>
  );
}

export default Instructions;
