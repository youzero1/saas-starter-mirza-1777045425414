export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateString));
}

export function getConditionColor(condition: string): string {
  switch (condition.toLowerCase()) {
    case 'new':
      return 'bg-green-100 text-green-700';
    case 'like new':
      return 'bg-emerald-100 text-emerald-700';
    case 'good':
      return 'bg-blue-100 text-blue-700';
    case 'fair':
      return 'bg-yellow-100 text-yellow-700';
    case 'poor':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}
