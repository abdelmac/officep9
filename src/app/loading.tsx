export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center" role="status" aria-label="Loading">
      <span className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
    </div>
  );
}
