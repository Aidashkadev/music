import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addSong } from '../../store/songsSlice'; // подставь свой action
import './addsong.css';

export default function AddSong() {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    genre: '',
    duration: '',
    releaseYear: '',
    rating: '',
    description: '',
    coverFile: null,
    audioFile: null,
  });

  const [coverPreview, setCoverPreview] = useState(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];

    if (file) {
      setFormData({ ...formData, [name]: file });

      if (name === 'coverFile') {
        const reader = new FileReader();
        reader.onloadend = () => setCoverPreview(reader.result);
        reader.readAsDataURL(file);
      }

      if (name === 'audioFile') {
        const url = URL.createObjectURL(file);
        setAudioPreviewUrl(url);
      }
    }
  };

  const handlePreviewPlay = () => {
    if (audioPreviewUrl) {
      const audio = new Audio(audioPreviewUrl);
      audio.play().catch(err => console.error('Preview play error:', err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // В реальном проекте здесь загрузи файлы на сервер (Firebase, Supabase, AWS S3) и получи URL
    // Для теста используем локальные URL (через URL.createObjectURL)
    const newSong = {
      id: Date.now().toString(),
      title: formData.title,
      artist: formData.artist,
      genre: formData.genre,
      duration: formData.duration,
      releaseYear: formData.releaseYear,
      rating: formData.rating,
      description: formData.description,
      coverUrl: coverPreview, // preview URL (в проде — реальный URL с сервера)
      link: audioPreviewUrl,  // preview URL (в проде — реальный URL)
      category: 'new', // или trending — подставь
    };

    dispatch(addSong(newSong));

    // Опционально: сразу запустить воспроизведение в глобальном плеере
    // dispatch(playSong(newSong)); // если у тебя есть такой action

    alert('Песня добавлена! Теперь она должна играть на фоне (проверь плеер).');
    // Очистить форму
    setFormData({ ...formData, title: '', artist: '', /* и т.д. */ });
    setCoverPreview(null);
    setAudioPreviewUrl(null);
  };

  return (
    <div className="add-song-page">
      <h1 className="page-title">Add New Song</h1>

      <form onSubmit={handleSubmit} className="add-song-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Artist</label>
            <input type="text" name="artist" value={formData.artist} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Genre</label>
            <input type="text" name="genre" value={formData.genre} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Duration (mm:ss)</label>
            <input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="3:45" />
          </div>

          <div className="form-group">
            <label>Release Year</label>
            <input type="number" name="releaseYear" value={formData.releaseYear} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Rating (1-10)</label>
            <input type="number" name="rating" min="1" max="10" value={formData.rating} onChange={handleChange} />
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="4" />
          </div>
        </div>

        <div className="form-group file-group">
  <label>Audio</label>
  <input 
    type="file" 
    name="audioFile" 
    accept="audio/*" 
    onChange={handleFileChange} 
    required 
  />
  {audioPreviewUrl && (
    <div className="preview-box audio-preview">
      <button type="button" className="preview-btn" onClick={handlePreviewPlay}>
        ▶ Прослушать трек
      </button>
      <audio controls src={audioPreviewUrl} className="audio-player" />
    </div>
  )}
</div>

        {/* Аудио */}
        <div className="form-group">
  <label>Audio</label>
  <input type="url" name="coverUrl" value={formData.coverUrl} onChange={handleChange} placeholder="https://example.com/cover.jpg" />
  {formData.coverUrl && (
    <div className="preview-box">
      <img src={formData.coverUrl} alt="Cover preview" className="cover-preview" onError={(e) => e.target.src = 'https://via.placeholder.com/300?text=Invalid+URL'} />
    </div>
  )}
</div>

        <button type="submit" className="add-btn">Add Song</button>
      </form>
    </div>
  );
}