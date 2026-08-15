export const formatCurrency = (amount) => {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

export const calculateDiscount = (price, percentage = 15) => {
  const numPrice = Number(price) || 0;
  const originalPrice = numPrice / (1 - percentage / 100);
  return {
    originalPrice: Number(originalPrice.toFixed(2)),
    savings: Number((originalPrice - numPrice).toFixed(2)),
    percentage,
  };
};

export const generateOrderId = () => {
  const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SS-2026-${randomStr}`;
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const truncateText = (text, maxLength = 60) => {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};
