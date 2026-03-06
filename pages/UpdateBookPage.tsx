import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import MenuForm from '../component/MenuForm';
import { updateMenu } from '../src/redux/slices/BookSlice';
import type { MenuBook } from '../src/type';
import type { AppDispatch } from '../src/redux/store';

const UpdateBookPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleCreate = async (data: MenuBook) => {
    try {
      const { id, ...rest } = data;
      const result = await dispatch(updateMenu({ id, data: rest as MenuBook }));
      if (result.meta.requestStatus === 'fulfilled') {
        navigate('/');
      } else {
        console.error("Gagal save data");
      }
    } catch (error) {
      console.error("Terjadi error:", error);
    }
  };

  return <MenuForm title="Tambah Menu Baru" onSubmit={handleCreate} />;
};

export default UpdateBookPage;