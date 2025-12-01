import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MealsByCategory() {
  const { category } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
        );
        const data = await res.json();
        setMeals(data.meals);
        setLoading(false);
      } catch (err) {
        console.error("Error:", err);
        setLoading(false);
      }
    };

    fetchMeals();
  }, [category]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Meals in Category: {category}</h2>

      {loading && <p>Loading...</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "15px" }}>
        {meals.map(meal => (
          <div key={meal.idMeal} style={{ border: "1px solid #ddd", padding: "10px" }}>
            <h4>{meal.strMeal}</h4>
            <img src={meal.strMealThumb} alt={meal.strMeal} width="100%" />
          </div>
        ))}
      </div>
    </div>
  );
}
