import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import MealDetails from "../pages/MealDetails";
import CreateMeal from "../pages/CreateMeal";
import EditMeal from "../pages/EditMeal";
import Statistics from "../pages/Statistics";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/meal/:id" element={<MealDetails />} />
        <Route path="/new" element={<CreateMeal />} />
        <Route path="/edit/:id" element={<EditMeal />} />
        <Route path="/stats" element={<Statistics />} />
      </Routes>
    </BrowserRouter>
  );
}
