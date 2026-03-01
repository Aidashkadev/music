import { Link } from 'react-router-dom';
import './songcard.css';

export default function SongCard({ song }) {
  const playSong = () => {
    // Пока заглушка — потом подключи реальный плеер через Redux или context
    // Например: dispatch(setCurrentSong(song));
    console.log(`Playing: ${song.title} — ${song.artist}`);
    // Или простой вариант: new Audio(song.link).play().catch(e => console.error(e));
  };

  return (
    <div className="song-card">
      <div className="cover-container">
        <img
          src={song.coverUrl || 'https://via.placeholder.com/300x300?text=No+Cover'}
          alt={`${song.title} by ${song.artist}`}
          className="album-cover"
        />
        <button className="play-btn" onClick={playSong} aria-label="Play song">
          ▶
        </button>
      </div>

      <div className="song-details">
        <h3 className="title">{song.title}</h3>
        <p className="artist">{song.artist}</p>

        <div className="card-actions">
          <Link to={`/songs/${song.id}`} className="detail-link">Detail</Link>
          <Link to={`/edit/${song.id}`} className="edit-link">Edit</Link>
        </div>
      </div>
    </div>
  );
}