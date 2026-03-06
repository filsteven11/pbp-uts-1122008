import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FetchMenus } from '../src/redux/slices/BookSlice';
import type { RootState, AppDispatch } from '../src/redux/store';
import type { MenuBook } from '../src/type';

const ListBookPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const menus = (useSelector(
    (state: RootState) => state.menu.items,
  ) ?? []) as MenuBook[];
  const loading = useSelector((state: RootState) => state.menu.loading);

  useEffect(() => {
    dispatch(FetchMenus());
  }, [dispatch]);

  if (loading) {
    return <h2 style={{ textAlign: 'center' }}>Loading…</h2>;
  }

  if (menus.length === 0) {
    return (
      <div>
        <h1>Daftar Buku</h1>
        <p>Data kosong</p>
      </div>
    );
  }
  return (
    <div>
      <h1>Daftar Buku</h1>
      <div className="menu-grid">
        {menus.map((m) => (
          <div key={m.id} className="menu-card">
            {m.imageurl && <img src={m.imageurl} alt={m.judul} style={{ maxWidth: '100%', height: 'auto' }} />}
            <p><strong>{m.judul}</strong></p>
            <p>{m.deskripsi}</p>
            <p>Tahun: {m.tahun}</p>
            <p>Kategori: {m.kategori}</p>
            <p>Status: {m.status}</p>
            <p>Peminjam: {m.peminjam ?? '-'}</p>
            <p>Dibuat: {new Date(m.createdAt).toLocaleDateString()}</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <Link to={`/edit/${m.id}`}>
                <button style={{ flex: 1 }}>Edit</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListBookPage;