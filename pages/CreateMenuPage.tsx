import { useNavigate } from 'react-router-dom';
import MenuForm from '../component/MenuForm';
import type { MenuItem } from '../src/type'; 

const CreateMenuPage = () => {
  const navigate = useNavigate();

 
  const handleCreate = async (data: MenuItem) => {
    try {
      const response = await fetch('https://kuis1-pbp.hansyulian.space/api/create-menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        navigate('/');
      } else {
        console.error("Gagal menyimpan data ke API");
      }
    } catch (error) {
      console.error("Terjadi kesalahan jaringan:", error);
    }
  };

  return <MenuForm title="Tambah Menu Baru" onSubmit={handleCreate} />;
};

export default CreateMenuPage;