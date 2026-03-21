const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://localhost:4000/api";

export async function apiFetch(path, { token, method = "GET", body } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed.");
  }
  return data;
}

export const api = {
  login: (body) => apiFetch("/auth/login", { method: "POST", body }),
  logout: (token) => apiFetch("/auth/logout", { method: "POST", token }),
  session: (token) => apiFetch("/auth/session", { token }),
  me: (token) => apiFetch("/users/me", { token }),
  updateMe: (token, body) => apiFetch("/users/me", { token, method: "PUT", body }),
  users: (token) => apiFetch("/users", { token }),
  userById: (token, userId) => apiFetch(`/users/${userId}`, { token }),
  createUser: (token, body) => apiFetch("/users", { token, method: "POST", body }),
  updateUser: (token, userId, body) => apiFetch(`/users/${userId}`, { token, method: "PUT", body }),
  assignRole: (token, userId, role) => apiFetch(`/users/${userId}/roles`, { token, method: "POST", body: { role } }),
  removeRole: (token, userId, role) => apiFetch(`/users/${userId}/roles/${role}`, { token, method: "DELETE" }),
  activateUser: (token, userId) => apiFetch(`/users/${userId}/activate`, { token, method: "PATCH" }),
  deactivateUser: (token, userId) => apiFetch(`/users/${userId}/deactivate`, { token, method: "PATCH" }),
  policies: (token) => apiFetch("/policies", { token }),
  createPolicy: (token, body) => apiFetch("/policies", { token, method: "POST", body }),
  amendments: (token) => apiFetch("/amendments", { token }),
  createAmendment: (token, body) => apiFetch("/amendments", { token, method: "POST", body }),
  reviewAmendment: (token, id, body) => apiFetch(`/amendments/${id}/review`, { token, method: "PATCH", body }),
  reductions: (token) => apiFetch("/reductions", { token }),
  createReduction: (token, body) => apiFetch("/reductions", { token, method: "POST", body }),
  reviewReduction: (token, id, body) => apiFetch(`/reductions/${id}/review`, { token, method: "PATCH", body }),
  claims: (token) => apiFetch("/claims", { token }),
  createClaim: (token, body) => apiFetch("/claims", { token, method: "POST", body }),
  reviewClaim: (token, id, body) => apiFetch(`/claims/${id}/review`, { token, method: "PATCH", body })
};
