export default function AdminPageMeta({
  description,
  children,
  className = "",
}: {
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  if (!description && !children) return null;

  return (
    <div
      className={`admin-page-meta mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      {description ? <p className="text-sm text-gray-500">{description}</p> : <span />}
      {children ? <div className="flex shrink-0 items-center gap-2">{children}</div> : null}
    </div>
  );
}
