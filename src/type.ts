export interface MenuBook {
  id: string;
  judul: string;
  deskripsi: string;
  tahun: number;
  kategori: bookCategory;
  status: bookStatus;
  peminjam: string | null;
  imageurl: string;  
  createdAt: string;
  updatedAt: string;
}

export type bookCategory = 'majalah' | 'novel' | 'pelajaran';
export type bookStatus = 'available' | 'borrowed';