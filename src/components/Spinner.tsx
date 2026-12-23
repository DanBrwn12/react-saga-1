import spinner from '../assets/spinner.png';

export default function Spinner() {
  return (
    <div className="spinner" role="status">
      <img src={spinner} alt="Загрузка..." />
    </div>
  );
}
