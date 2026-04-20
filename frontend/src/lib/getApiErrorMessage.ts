import axios from 'axios';

interface ApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
  message?: string;
  detail?: string;
}

function formatDetails(details: unknown): string | null {
  if (!details) return null;

  if (typeof details === 'string') return details;

  if (Array.isArray(details)) {
    const messages = details
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object' && 'message' in item) {
          return String((item as { message?: unknown }).message ?? '');
        }
        return '';
      })
      .filter(Boolean);

    return messages.length ? messages.join(' | ') : null;
  }

  if (typeof details === 'object') {
    const values = Object.values(details as Record<string, unknown>)
      .flatMap((value) => (Array.isArray(value) ? value : [value]))
      .map((value) => String(value))
      .filter(Boolean);

    return values.length ? values.join(' | ') : null;
  }

  return null;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) return fallback;

  const status = error.response?.status;
  const data = error.response?.data as ApiErrorPayload | undefined;
  const message = data?.error?.message || data?.message || data?.detail;
  const details = formatDetails(data?.error?.details);
  const statusLabel = status ? `HTTP ${status}` : null;

  if (message && details) {
    return `${message} (${details}${statusLabel ? ` • ${statusLabel}` : ''})`;
  }

  if (message) {
    return statusLabel ? `${message} (${statusLabel})` : message;
  }

  return fallback;
}
