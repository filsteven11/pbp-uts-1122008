import React, { useState } from 'react';
import type { bookCategory, bookStatus, MenuBook } from '../src/type';

interface Props {
  initialData?: MenuBook;
  onSubmit: (data: MenuBook) => void;
  title: string;
}

const MenuForm: React.FC<Props> = ({ initialData, onSubmit, title }) => {
  const [formData, setFormData] = useState<MenuBook>({
    id: initialData?.id || '',
    judul: initialData?.judul || '',
    deskripsi: initialData?.deskripsi || '',
    tahun: initialData?.tahun || new Date().getFullYear(),
    kategori: initialData?.kategori || 'majalah',
    status: initialData?.status || 'available',
    peminjam: initialData?.peminjam || null,
    imageurl: initialData?.imageurl || '',
    createdAt: initialData?.createdAt || new Date().toISOString(),
    updatedAt: initialData?.updatedAt || new Date().toISOString(),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.judul.startsWith('1122008')) {
      alert('Awalan NIM (1122008)');
      return;
    }
    onSubmit(formData);
  };

  const containerStyle = {
    maxWidth: '500px',
    margin: 'auto',
    padding: '20px',
    background: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
  };

  const inputStyle = {
    padding: '10px',
    border: '2px solid #ff6f61',
    borderRadius: '6px',
    fontSize: '1rem',
    background: '#fff8fb',
  };

  const selectStyle = {
    padding: '10px',
    border: '2px solid #ff6f61',
    borderRadius: '6px',
    background: '#fff8fb',
  };

  const buttonStyle = {
    padding: '12px',
    background: '#ffc72c',
    color: '#d30000',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    textTransform: 'uppercase' as const,
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>{title}</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-field">
          <label>Judul Buku</label>
          <input
            style={inputStyle}
            value={formData.judul}
            onChange={(e) =>
              setFormData({ ...formData, judul: e.target.value.toLowerCase() })
            }
            placeholder=" "
            required
          />
        </div>

        <div className="form-field">
          <label>Deskripsi</label>
          <textarea
            style={{ ...inputStyle, height: '80px' }}
            value={formData.deskripsi}
            onChange={(e) =>
              setFormData({ ...formData, deskripsi: e.target.value.toLowerCase() })
            }
            placeholder="Deskripsi"
            required
          />
        </div>

        <div className="form-field">
          <label>Tahun</label>
          <input
            style={inputStyle}
            type="number"
            value={formData.tahun}
            onChange={(e) =>
              setFormData({ ...formData, tahun: parseInt(e.target.value, 10) })
            }
          />
        </div>

        <div className="form-field">
          <label>Kategori</label>
          <select
            style={selectStyle}
            value={formData.kategori}
            onChange={(e) =>
              setFormData({ ...formData, kategori: e.target.value as bookCategory })
            }
          >
            <option value="majalah">majalah</option>
            <option value="novel">novel</option>
          </select>
        </div>

        <div className="form-field">
          <label>Status</label>
          <select
            style={selectStyle}
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value as bookStatus })
            }
          >
            <option value="available">available</option>
            <option value="borrowed">borrowed</option>
          </select>
        </div>

        <div className="form-field">
          <label>Image URL</label>
          <input
            style={inputStyle}
            value={formData.imageurl}
            onChange={(e) =>
              setFormData({ ...formData, imageurl: e.target.value })
            }
            placeholder="http://..."
          />
        </div>

        <div style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
          <button type="submit" style={buttonStyle}>
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
};

export default MenuForm;