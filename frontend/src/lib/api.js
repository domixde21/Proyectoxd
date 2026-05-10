const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiGet(ruta) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!respuesta.ok) {
    throw new Error('Error al conectar con Laravel');
  }

  return respuesta.json();
}