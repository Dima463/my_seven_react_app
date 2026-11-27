import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard.jsx';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_HOST = ['https://www', 'omdbapi', 'com/'].join('.');

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q')?.trim() || '';
  const [query, setQuery] = useState(q);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!q) return;
    let ignore = false;
    const params = new URLSearchParams({ s: q, apikey: API_KEY });
    Promise.resolve().then(() => {
      if (!ignore) { setLoading(true); setError(''); }
    });
    fetch(API_HOST + '?' + params.toString())
      .then((r) => r.json())
      .then((d) => {
        if (ignore) return;
        if (d.Response === 'True') setMovies(d.Search);
        else { setMovies([]); setError(d.Error || 'Ничего не найдено'); }
      })
      .catch((e) => { if (!ignore) setError(e.message); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [q]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) { setMovies([]); setError(''); setSearchParams({}); }
    else setSearchParams({ q: query.trim() });
  };

  return (
    <section className="page">
      <h1 className="page__title">Поиск фильмов</h1>
      <form onSubmit={onSubmit} className="search-form">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Введите название (Matrix, Batman)..." className="search-form__input" />
        <button type="submit" className="search-form__btn">Найти</button>
      </form>
      {loading && <p className="status-msg">Поиск...</p>}
      {error && <p className="status-msg error">{error}</p>}
      <div className="movies-grid">
        {movies.map((m) => <MovieCard key={m.imdbID} movie={m} />)}
      </div>
    </section>
  );
}
