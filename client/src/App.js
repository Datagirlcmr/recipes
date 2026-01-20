import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Recipe from './pages/Recipe';
import NewRecipe from './pages/NewRecipe';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Recipes />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/new" element={<NewRecipe />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
