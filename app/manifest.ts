import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ToursRed - Red de Turismo y Agencia de Viajes Digital',
    short_name: 'ToursRed',
    description: 'Red de Turismo y Agencia de Viajes Digital en México. Reserva tours de agencias locales, arma tu viaje a la medida y contrata seguro, eSIM, renta de auto y más.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    orientation: 'portrait',
    icons: [
      {
        src: '/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    categories: ['travel', 'tourism', 'business'],
    lang: 'es',
  };
}
