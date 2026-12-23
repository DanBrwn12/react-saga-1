interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <div className="error-view" role="alert">
      <span>{message}</span>

      <button type="button" onClick={onRetry}>
        Повторить запрос
      </button>
    </div>
  );
}
