'use client';

import { useEffect, useState } from 'react';
import { apiGet } from '../lib/api';
export default function Home() {
  const [mensaje, setMensaje] = useState('Cargando...');

  useEffect(() => {
    apiGet('/prueba')
      .then((data) => setMensaje(data.mensaje))
      .catch(() => setMensaje('Error al conectar con Laravel'));
  }, []);

  return (
    <main style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>Next.js conectado con Laravel</h1>
      <p>Respuesta del backend:</p>
      <h2>{mensaje}</h2>
    </main>
  );
}