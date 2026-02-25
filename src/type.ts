export type MenuSize = 'small' | 'medium' | 'large';
export type MenuLabel = 'vegan' | 'gluten_free' | 'halal' | 'low_cal';
export type MenuCategory = 'makanan' | 'minuman';

export interface MenuItem {
  id?: string;
  nama: string;
  deskripsi: string;
  harga: number;
  size: 'small' | 'medium' | 'large';
  label: 'vegan' | 'gluten_free' | 'halal' | 'low_cal';
  kategori: 'makanan' | 'minuman';
}