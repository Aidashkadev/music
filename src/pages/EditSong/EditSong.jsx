import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateSong } from '../../store/songsSlice';
import { useNavigate, useParams } from 'react-router-dom';
import "../AddSong/addsong.css"; // Можно переиспользовать стили

export default function EditSong() {
  const { id } = useParams();
  const { songs } = useSelector(state => state.songs);
  const song = songs.find(s => s.id === parseInt(id));

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [songData, setSongData] = useState(song || {});

  useEffect(() => {
    if (!song) navigate('/songs');
  }, [song, navigate]);

  const handleChange = (e) => {
    setSongData({ ...songData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateSong(songData));
    navigate(`/songs/${song.id}`);
  };

  return (
    <div className="add-song">
      <h2>Edit Song</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={songData.title} onChange={handleChange} required />
        <input name="artist" placeholder="Artist" value={songData.artist} onChange={handleChange} required />
        <input name="genre" placeholder="Genre" value={songData.genre} onChange={handleChange} required />
        <input name="duration" placeholder="Duration" value={songData.duration} onChange={handleChange} required />
        <input name="releaseYear" placeholder="Release Year" type="number" value={songData.releaseYear} onChange={handleChange} required />
        <input name="rating" placeholder="Rating" type="number" step="0.1" value={songData.rating} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={songData.description} onChange={handleChange} required />
        <button type="submit">Update Song</button>
        <button onClick={() => navigate(-1)} className="back-btn">⬅ Back</button>
      
      </form>
    </div>
  );
}

