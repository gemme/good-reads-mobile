import { URL as API_URL } from '../constants';
//const URL = 'http://localhost:3000';

export const handlerRequest = async (
  request: Request,
  endpoint = '',
  base = '',
) => {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);

  if (searchParams.has('page')) {
    endpoint += `?page=${searchParams.get('page')}`;
  }
  if (searchParams.has('limit')) {
    endpoint += endpoint.includes('?')
      ? `&limit=${searchParams.get('limit')}`
      : `?limit=${searchParams.get('limit')}`;
  }
  const method = request.method;
  let headers = undefined;
  let body = undefined;

  const path = endpoint;

  if (method === 'POST' || method === 'PUT') {
    if (request.body) {
      headers = {};
      headers['Content-Type'] = 'application/json';

      const authorizationHeader = request.headers.get('Authorization');
      if (authorizationHeader && authorizationHeader.startsWith('Bearer ')) {
        const token = authorizationHeader.substring(7); // Extracts the token after "Bearer "
        console.log('Extracted Bearer Token:', token);
        headers['Authorization'] = `Bearer ${token}`;
      }
      body = await request.json();
    }
  }
  //
  console.log('handlerRequest', { API_URL, method, base, path, body, headers });

  try {
    const response = await fetch(`${API_URL}/api/${base}/${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    //console.log('fetch response', response);
    if (response.ok) {
      const data = await response.json();
      return Response.json(data);
    }
    throw new Error('Network response was not ok');
  } catch (error) {
    console.error('Error fetching API:', error);
    return Response.json({ error: 'Error fetching API' }, { status: 500 });
  }
};
