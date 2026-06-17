interface PageHeaderProps {
  title: string;
  description?: string;
  count?: number;
  countLabel?: string;
}

export function PageHeader({ title, description, count, countLabel = "kết quả" }: PageHeaderProps) {
  return (
    <div className="mb-6 border-b border-gray-200 pb-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          )}
        </div>
        {count !== undefined && (
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900">{count}</span> {countLabel}
          </p>
        )}
      </div>
    </div>
  );
}
