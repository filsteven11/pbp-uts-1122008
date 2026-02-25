import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MenuForm from '../component/MenuForm';
import type { MenuItem } from '../src/type';

const EditMenuPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [menu, setMenu] = useState<MenuItem | null>(null);

  useEffect(() => {
    fetch(`https://kuis1-pbp.hansyulian.space/api/menu/${id}`)
      .then(res => res.json())
      .then(setMenu)
      .catch(err => console.error("Fetch error:", err));
  }, [id]);

  const handleUpdate = async (data: MenuItem) => {
    await fetch(`https://kuis1-pbp.hansyulian.space/api/update-menu/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    navigate('/');
  };

  if (!menu) return <p>Loading.</p>;

  return <MenuForm key={menu.id} title="Edit Menu" initialData={menu} onSubmit={handleUpdate} />;
};

export default EditMenuPage;