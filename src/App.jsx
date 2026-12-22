import Accueil from './page/Accueil.jsx';
import AjouterFilm from './page/AjouterFilm.jsx';
import Favoris from './page/Favoris.jsx';
import Films from './page/Films.jsx';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
export default function App() {
  

  const films = [ 
    {
      id: 1,
      titre: "Inception", 
      realisateur: "Christopher Nolan", 
      annee: 2010, 
      genre: "Science-fiction", 
      note: 9, 
      image: "https://placehold.co/300x400?text=Inception" 
    },
    {
      id: 2,
      titre: "Titanic", 
      realisateur: "James Cameron", 
      annee:  1997, 
      genre:  "Romance", 
      note: 8, 
       image: "https://placehold.co/300x400?text=Titanic" 
    },
    {
      id: 3, 
      titre: "Avatar", 
      realisateur: "James Cameron", 
      annee: 2009, genre: "Science-fiction", 
      note: 9,
      image: "https://placehold.co/300x400?text=Avatar" 
    },
    {
    id: 4, 
    titre: "The Dark Knight", 
    realisateur: "Christopher Nolan", 
    annee: 2008, genre: "Action", 
    note: 10, 
    image: "https://placehold.co/300x400?text=Dark+Knight" 
    },
    {
      id: 5, 
      titre: "Gladiator", 
      realisateur: "Ridley Scott", 
      annee: 2000, genre: "Action",
       note: 8, image: "https://placehold.co/300x400?text=Gladiator" 
    }
  ];

  
  return (
  
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">

            <div className="flex gap-6">
              <Link to="/">Accueil</Link>
              <Link to="/Films">Films</Link>
              <Link to="/AjouterFilm">Ajouter</Link>
              <Link to="/Favoris">Favoris</Link>
              
            </div>
          </div>
        </nav>
        <main className='max-w-4xl px-5 py-10'>
          <Routes>
            <Route path="/" element={<Accueil/>} />
            <Route path="/Films" element={<Films/>} />
            <Route path="/AjouterFilm" element={<AjouterFilm/>} />
            <Route path="/Favoris" element={<Favoris/>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
