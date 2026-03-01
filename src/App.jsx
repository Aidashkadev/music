import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Songs from "./pages/Songs/Songs";
import SongDetail from "./pages/SongDetail/SongDetail";
import AddSong from "./pages/AddSong/AddSong";
import EditSong from "./pages/EditSong/EditSong";
import Header from "./components/Header";
import { useSelector } from 'react-redux';  // ← обязательно импортируй

function App() {
  // Получаем currentSong из Redux store
  const currentSong = useSelector(state => state.songs.currentSong);

  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/songs" element={<Songs />} />
        <Route path="/songs/:id" element={<SongDetail />} />
        <Route path="/add" element={<AddSong />} />
        <Route path="/edit/:id" element={<EditSong />} />
      </Routes>

      {/* Глобальный плеер — показываем только если есть текущая песня */}
      {currentSong && (
        <audio
          src={currentSong.link}
          autoPlay
          controls
          className="global-player"
          onEnded={() => console.log('Песня закончилась')} // можно заменить на переход к следующей
        >
          Ваш браузер не поддерживает воспроизведение аудио.
        </audio>
      )}
    </div>
  );
}

export default App;