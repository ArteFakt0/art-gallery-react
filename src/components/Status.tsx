export function Loading() {
  return (
    <p className="status" role="status">
      Завантаження…
    </p>
  );
}

export function Message({ children }: { children: string }) {
  return (
    <p className="status" role="status">
      {children}
    </p>
  );
}

interface ErrorBoxProps {
  message: string;
  onRetry: () => void;
  retryLabel?: string;
}

export function ErrorBox({ message, onRetry, retryLabel = 'Спробувати ще' }: ErrorBoxProps) {
  return (
    <div className="status status--error" role="alert">
      <p>{message}</p>
      <button type="button" onClick={onRetry}>
        {retryLabel}
      </button>
    </div>
  );
}
