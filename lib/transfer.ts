export function formatTransferSize(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

export async function readTransferResponse<T>(response: Response): Promise<T> {
  const data = response.headers.get('content-type')?.includes('application/json')
    ? await response.json().catch(() => null)
    : null;

  if (response.ok && data) return data;
  if (response.status === 413) throw new Error('The transfer service rejected this file size.');
  if (response.status >= 500 || !data) {
    throw new Error('The transfer service is unavailable. Try again later.');
  }
  if (response.status === 404 || response.status === 410) {
    throw new Error('This link has expired or could not be found.');
  }
  throw new Error(typeof data.error === 'string' ? data.error : 'The transfer request failed.');
}
