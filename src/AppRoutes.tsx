import { Routes, Route } from 'react-router-dom';
import ListBookPage from '../pages/ListBookPage';
import UpdateBookPage from '../pages/UpdateBookPage';
import EditBookPage from '../pages/EditBookPage';   // note the capital “B”

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ListBookPage />} />
      <Route path="/update" element={<UpdateBookPage />} />
      <Route path="/edit" element={<EditBookPage />} />
    </Routes>
  );
};

export default AppRoutes;