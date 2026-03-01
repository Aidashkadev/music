import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSongs } from '../../store/songsSlice';
import SongCard from '../../components/SongCard/SongCard';
import Loader from '../../components/Loader/Loader';
import './home.css';

export default function Home() {
  const dispatch = useDispatch();
  const { songs, loading } = useSelector(state => state.songs);

  useEffect(() => {
    dispatch(fetchSongs());
  }, [dispatch]);

  // Фильтруем песни по категориям
  const trending = songs.filter(song => song.category === 'trending');
  const newReleases = songs.filter(song => song.category === 'new');

  if (loading) return <Loader />;

  return (
    <div className="home">
      <section className="trending-section">
        <h2 className="section-title">🔥 Trending Songs</h2>
        
        <div className="songs-grid">
          {trending.map(song => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      <section className="new-releases-section">
        <h2 className="section-title">🆕 New Releases</h2>
        
        <div className="songs-grid">  {/* используем один и тот же класс для единообразия */}
          {newReleases.map(song => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>
      // После New Releases
<section className="recent-section">
  <h2 className="section-title">Recent Songs</h2>
  <div className="songs-grid">
    {songs.slice(0, 10).map(song => (  // покажи последние 10, или все
      <SongCard key={song.id} song={song} />
    ))}
  </div>
</section>
    </div>
  );
}