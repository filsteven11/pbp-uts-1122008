import { Routes, Route } from 'react-router-dom';
import ListMenuPage from '../pages/ListMenuPage';
import CreateMenuPage from '../pages/CreateMenuPage';
import EditMenuPage from '../pages/EditMenuPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ListMenuPage />} />
      <Route path="/create" element={<CreateMenuPage />} />
      <Route path="/edit/:id" element={<EditMenuPage />} />
    </Routes>
  );
};

export default AppRoutes;