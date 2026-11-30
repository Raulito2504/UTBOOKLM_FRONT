export function DismissibleAlert({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  return (
    <div
      role="alert"
      className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
    >
      <p>{message}</p>
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={onDismiss}
        className="rounded-lg px-2 text-lg leading-none hover:bg-red-100"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}
