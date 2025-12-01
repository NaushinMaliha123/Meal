import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
      const data = await res.json();
      setCategories(data.categories);
      setLoading(false);
    } catch (error) {
      console.error("Error loading categories:", error);
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Meal Categories</h1>

      <button onClick={fetchCategories}>View Meal Categories</button>

      {loading && <p>Loading...</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px", marginTop: "20px" }}>
        {categories.map(cat => (
          <div key={cat.idCategory} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            <h3>{cat.strCategory}</h3>
            <img src={cat.strCategoryThumb} alt={cat.strCategory} width="100%" />
            <p>{cat.strCategoryDescription.substring(0, 100)}...</p>

            {/* View Food Link */}
            <Link to={`/category/${cat.strCategory}`}>View Food</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
