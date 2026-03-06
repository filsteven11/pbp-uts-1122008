import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import MenuForm from '../component/MenuForm';
import { fetchMenuById, updateMenu } from '../src/redux/slices/BookSlice';
import type { MenuBook } from '../src/type';
import type { AppDispatch } from '../src/redux/store';

const EditBookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [menu, setMenu] = useState<MenuBook | null>(null);

  useEffect(() => {
    if (id) {
      dispatch(fetchMenuById(id)).then((result) => {
        if (result.payload) {
          setMenu(result.payload);
        }
      });
    }
  }, [id, dispatch]);

  const handleUpdate = async (data: MenuBook) => {
    if (id) {
      const result = await dispatch(updateMenu({ id, data }));
      if (result.meta.requestStatus === 'fulfilled') {
        navigate('/');
      }
    }
  };

  if (!menu) return <p>Loading.</p>;

  return <MenuForm key={menu.id} title="Edit Menu" initialData={menu} onSubmit={handleUpdate} />;
};

export default EditBookPage;