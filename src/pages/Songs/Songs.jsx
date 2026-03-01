import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSongs } from '../../store/songsSlice';
import SongCard from '../../components/SongCard/SongCard';
import Loader from '../../components/Loader/Loader';
import './songs.css';

export default function Songs() {
  const dispatch = useDispatch();
  const { songs, loading } = useSelector(state => state.songs);

  useEffect(() => { dispatch(fetchSongs()); }, [dispatch]);

  if (loading) return <Loader />;

  return (
    <div className="songs-page">
      <h2>All Songs</h2>
      <div className="song-grid">
        {songs.map(song => <SongCard key={song.id} song={song} />)}
      </div>
    </div>
  );
}