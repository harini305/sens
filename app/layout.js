import '@fontsource/unna/400.css';
import '@fontsource/unna/700.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import './globals.css';

export const metadata = {
  title: 'SenS Hotel & Spa Ubud: four-star hotel, spa and ballroom in Peliatan',
  description: 'A four-star hotel of 97 rooms in Peliatan, Ubud, with SenS Spa, Yonne Cafe & Bar and the Peliatan Ballroom, the largest ballroom in Ubud.',
  icons: { icon: '/img/logo.png' },
};
export const viewport = { themeColor: '#0B3446' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
