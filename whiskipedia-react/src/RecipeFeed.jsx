import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function RecipeFeed() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchRecipes = async (query) => {
    try {
      const res = await fetch(
        `http://127.0.0.1:5000/api/recipes?query=${query || "cake"}`
      );
      const data = await res.json();
      setRecipes(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRecipes("cake"); // default recipes
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes(search);
  };

  return (
    <section
      className="recipe-feed-section py-5"
      style={{ backgroundColor: "#f5e0c3", minHeight: "100vh" }}
    >
      <div className="container">
        <h2 className="text-center mb-4" style={{ fontWeight: "bold" }}>
          Recipe Finder
        </h2>

        {/* Search Bar */}
        <form
          className="d-flex justify-content-center mb-5"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control w-50"
            style={{
              borderRadius: "50px",
              padding: "12px 25px",
              fontSize: "1rem",
              border: "2px solid #D2691E",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
            }}
          />
          <button
            type="submit"
            className="btn ms-3"
            style={{
              backgroundColor: "#D2691E",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "50px",
              padding: "12px 25px",
              fontSize: "1rem",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#A0522D")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#D2691E")
            }
          >
            Search
          </button>
        </form>

        {/* Recipe Cards */}
        <div className="row g-4 justify-content-center">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="col-12 col-sm-6 col-md-4">
              <div
                className="card h-100 text-white"
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow =
                    "0 15px 30px rgba(0,0,0,0.3)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
                }}
                onClick={() => navigate(`/recipe/${recipe.id}`)} // navigate to Instructions
              >
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                    transition: "transform 0.3s",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    height: "50%",
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))",
                  }}
                ></div>
                <div
                  className="card-body text-center"
                  style={{ position: "absolute", bottom: "10px", width: "100%" }}
                >
                  <h5
                    className="card-title"
                    style={{
                      fontWeight: "bold",
                      textShadow: "0 2px 5px rgba(0,0,0,0.5)",
                    }}
                  >
                    {recipe.title}
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RecipeFeed;
