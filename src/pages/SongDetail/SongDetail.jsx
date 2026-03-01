import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { deleteSong } from '../../store/songsSlice';
import { useNavigate } from 'react-router-dom';
import './songdetail.css';

export default function SongDetail() {
  const { id } = useParams();
  const { songs } = useSelector(state => state.songs);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const song = songs.find(s => s.id === parseInt(id));
  if (!song) return <p>Song not found</p>;

  const handleDelete = () => {
    dispatch(deleteSong(song.id));
    navigate('/songs');
  };

  return (
    <div className="song-detail">
      <img src={song.cover} alt={song.title} />
      <h2>{song.title}</h2>
      <p><strong>Artist:</strong> {song.artist}</p>
      <p><strong>Genre:</strong> {song.genre}</p>
      <p><strong>Duration:</strong> {song.duration}</p>
      <p><strong>Year:</strong> {song.releaseYear}</p>
      <p>{song.description}</p>
      <button onClick={handleDelete} className="delete-btn">Delete</button>
      // Добавляем рядом с Delete
      <button onClick={() => navigate(`/edit/${song.id}`)} className="edit-btn">Edit</button>
      <button onClick={() => navigate(-1)} className="back-btn">⬅ Back</button>
      
    </div>
  );
}