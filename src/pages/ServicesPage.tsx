import { useEffect } from 'react';
import { Link } from 'react-router';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { listRequested } from '../store/servicesSlice';

import Spinner from '../components/Spinner';
import ErrorView from '../components/ErrorView';

export default function ServicesPage() {
  const dispatch = useAppDispatch();

  const { data, loading, error } = useAppSelector((state) => state.services.list);

  useEffect(() => {
    dispatch(listRequested());
  }, [dispatch]);

  if (error) {
    return <ErrorView message={error} onRetry={() => dispatch(listRequested())} />;
  }

  if (loading || data === null) {
    return <Spinner />;
  }

  return (
    <section>
      <h1>Услуги</h1>

      {data.length === 0 && <p>Услуг пока нет.</p>}

      <ul className="services">
        {data.map((service) => (
          <li key={service.id}>
            <Link to={`/${service.id}/details`}>
              <span>{service.name}</span>

              <strong>{service.price.toLocaleString('ru-RU')} ₽</strong>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
