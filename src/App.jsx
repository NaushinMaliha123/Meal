import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoryPage from "./pages/CategoryPage";
import MealsByCategory from "./pages/MealsByCategory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CategoryPage />} />
        <Route path="/category/:category" element={<MealsByCategory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
