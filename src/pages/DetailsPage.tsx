import { useEffect } from 'react';
import { useParams } from 'react-router';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { detailsRequested } from '../store/servicesSlice';

import Spinner from '../components/Spinner';
import ErrorView from '../components/ErrorView';

export default function DetailsPage() {
  const { id } = useParams();

  const dispatch = useAppDispatch();

  const details = useAppSelector((state) => state.services.details);

  useEffect(() => {
    if (id) {
      dispatch(detailsRequested(id));
    }
  }, [id, dispatch]);

  if (!id) {
    return null;
  }

  if (details.id !== id || details.loading) {
    return <Spinner />;
  }

  if (details.error) {
    return <ErrorView message={details.error} onRetry={() => dispatch(detailsRequested(id))} />;
  }

  const service = details.data;

  if (!service) {
    return null;
  }

  return (
    <article className="details">
      <h1>{service.name}</h1>

      <strong>{service.price.toLocaleString('ru-RU')} ₽</strong>

      <p>{service.content}</p>
    </article>
  );
}
