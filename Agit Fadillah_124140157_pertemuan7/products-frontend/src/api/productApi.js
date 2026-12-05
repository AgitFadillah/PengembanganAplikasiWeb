const API_URL = 'http://localhost:6543/api/v1';

async function request(path, options = {}) {
  const headers = { ...options.headers };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return null;
  }

  const responseText = await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const errors = data && data.errors ? data.errors : {};
    const firstError = Object.values(errors)[0];
    const message = Array.isArray(firstError) ? firstError[0] : firstError;
    const error = new Error(message || `Request failed with status ${response.status}`);
    error.fieldErrors = errors;
    throw error;
  }

  if (data === null) {
    throw new Error('Server returned an invalid JSON response.');
  }

  return data;
}

export const productApi = {
  getAll() {
    return request('/products');
  },

  getById(id) {
    return request(`/products/${id}`);
  },

  getCategories() {
    return request('/categories');
  },

  create(product) {
    return request('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  },

  update(id, product) {
    return request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  },

  delete(id) {
    return request(`/products/${id}`, {
      method: 'DELETE',
    });
  },
};
