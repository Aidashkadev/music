import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Загрузка песен с JSON с задержкой
export const fetchSongs = createAsyncThunk(
  'songs/fetchSongs',
  async () => {
    const response = await fetch('/songs.json');
    const data = await response.json();
    await new Promise(resolve => setTimeout(resolve, 1500));
    return data;
  }
);

const songsSlice = createSlice({
  name: 'songs',
  initialState: {
    songs: [],
    loading: false,
    error: null,
    currentSong: null,          // ← теперь правильно внутри initialState
  },
  reducers: {
    playSong: (state, action) => {
      state.currentSong = action.payload;
    },
    addSong: (state, action) => {
      state.songs.push(action.payload);
    },
    updateSong: (state, action) => {
      const index = state.songs.findIndex(song => song.id === action.payload.id);
      if (index !== -1) state.songs[index] = action.payload;
    },
    deleteSong: (state, action) => {
      state.songs = state.songs.filter(song => song.id !== action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.songs = action.payload;
        state.loading = false;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка загрузки';
        state.loading = false;
      });
  }
});

export const { playSong, addSong, updateSong, deleteSong } = songsSlice.actions;
export default songsSlice.reducer;