import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import type { MenuItem } from '../src/type';

const ListMenuPage = () => {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('https://cors-anywhere.herokuapp.com/https://kuis1-pbp.hansyulian.space/api/list-menu');
      
      if (!res.ok) throw new Error('Gagal mengambil data');
      
      const data = await res.json();
      setMenus(data);
    } catch (err) {
      console.error("Gagal ambil data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) return <h2 style={{ textAlign: 'center' }}>Memuat data menu...</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Daftar Menu Restoran</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {menus.length === 0 ? (
          <p>Data kosong </p>
        ) : (
          menus.map((m) => (
            <div key={m.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              <h3>{m.nama}</h3>
              <p>{m.deskripsi}</p>
              <p><strong>Rp {m.harga.toLocaleString()}</strong></p>
              <Link to={`/edit/${m.id}`}><button>Edit</button></Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListMenuPage;