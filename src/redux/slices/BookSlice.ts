import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { MenuBook} from '../../type';

interface MenuState {
  items: MenuBook[];
  loading: boolean;
  error: string | null;
}

const initialState: MenuState = {
  items: [],
  loading: false,
  error: null,
};


export const FetchMenus = createAsyncThunk(
  'menu/FetchMenu',
  async ({  data }: { id: string; data: MenuBook }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/buku/', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Gagal menampilkan book menu');
      const result = await response.json();
      return result;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchMenuById = createAsyncThunk(
  'menu/fetchMenuById',
  async (id: string, { rejectWithValue }) => {
    try {
      const res = await fetch(`/api/buku/${id}`);
      if (!res.ok) throw new Error('Gagal mengambil data');
      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const updateMenu = createAsyncThunk(
  'menu/updateMenu',
  async ({ id, data }: { id: string; data: MenuBook }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/buku/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Gagal update menu');
      const result = await response.json();
      return result;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const PinjamMenu = createAsyncThunk(
  'menu/PinjamMenu',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/buku/${id}/pinjam`, {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Gagal pinjam ');
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);
export const BalikMenu = createAsyncThunk(
  'menu/BalikMenu',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/buku/${id}/balik`, {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Gagal Balikin Buku ');
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);
const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(FetchMenus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(FetchMenus.fulfilled, (state, action: PayloadAction<MenuBook[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(FetchMenus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    .addCase(fetchMenuById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMenuById.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(fetchMenuById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    .addCase(updateMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateMenu.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    .addCase(PinjamMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(PinjamMenu.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(PinjamMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })


      .addCase(BalikMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(BalikMenu.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(BalikMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = menuSlice.actions;
export default menuSlice.reducer;
