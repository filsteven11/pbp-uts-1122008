import React, { useState } from 'react';
import type { MenuItem, MenuSize, MenuLabel, MenuCategory } from '../src/type';

interface Props {
  initialData?: MenuItem;
  onSubmit: (data: MenuItem) => void;
  title: string;
}

const MenuForm: React.FC<Props> = ({ initialData, onSubmit, title }) => {
  const [formData, setFormData] = useState<MenuItem>({
    nama: initialData?.nama || '',
    deskripsi: initialData?.deskripsi || '',
    harga: initialData?.harga || 0,
    size: initialData?.size || 'small',
    label: initialData?.label || 'halal',
    kategori: initialData?.kategori || 'makanan'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama.startsWith('11')) {
      alert("Error: Nama harus diawali NIM (1122008)");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', padding: '20px' }}>
      <h2>{title}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value.toLowerCase()})} placeholder="NIM_Nama" required />
        <textarea value={formData.deskripsi} onChange={e => setFormData({...formData, deskripsi: e.target.value.toLowerCase()})} placeholder="Deskripsi" required />
        <input type="number" value={formData.harga} onChange={e => setFormData({...formData, harga: Number(e.target.value)})} placeholder="Harga" required />
        
        <select value={formData.size} onChange={e => setFormData({...formData, size: e.target.value as MenuSize})}>
          <option value="small">small</option>
          <option value="medium">medium</option>
          <option value="large">large</option>
        </select>

        <select value={formData.label} onChange={e => setFormData({...formData, label: e.target.value as MenuLabel})}>
          <option value="halal">halal</option>
          <option value="vegan">vegan</option>
          <option value="gluten_free">gluten_free</option>
          <option value="low_cal">low_cal</option>
        </select>

        <select value={formData.kategori} onChange={e => setFormData({...formData, kategori: e.target.value as MenuCategory})}>
          <option value="makanan">makanan</option>
          <option value="minuman">minuman</option>
        </select>

        <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white' }}>Simpan</button>
      </form>
    </div>
  );
};

export default MenuForm;