import { Link, Route, Routes } from 'react-router';

import DetailsPage from './pages/DetailsPage';
import ServicesPage from './pages/ServicesPage';

import './App.css';

export default function App() {
  return (
    <main className="container">
      <Routes>
        <Route path="/" element={<ServicesPage />} />

        <Route
          path="/:id/details"
          element={
            <>
              <Link className="back" to="/">
                ← Все услуги
              </Link>

              <DetailsPage />
            </>
          }
        />
      </Routes>
    </main>
  );
}
