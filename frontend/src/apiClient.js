export async function api(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("ps_token");

  const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api${path}`,  {
    method,
    headers: {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}