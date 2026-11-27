import { lazy, Suspense } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import './App.css';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'));
const MovieDetailsPage = lazy(() => import('./pages/MovieDetailsPage.jsx'));

function NotFoundPage() {
  return (
    <section className="page not-found">
      <h1>404 — Страница не найдена</h1>
      <p>Запрошенный маршрут не существует.</p>
      <Link to="/" className="search-form__btn">На главную</Link>
    </section>
  );
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Suspense fallback={<p className="status-msg">Загрузка страницы...</p>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/movie/:id" element={<MovieDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
