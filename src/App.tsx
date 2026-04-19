import { Routes, Route } from "react-router-dom";
import { CharacterListPage } from "./pages/character-list.page";
import { CharacterDetailPage } from "./pages/character-detail.page";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CharacterListPage />} />
      <Route path="/character/:id" element={<CharacterDetailPage />} />
    </Routes>
  );
}

export default App;