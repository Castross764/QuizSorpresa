import './globals.css'
import Nav from '../components/Nav';

export const metadata = {
  title: 'Mini-App Clima',
  description: 'Consulta el clima de una ciudad - Next.js + TypeScript + Tailwind',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Nav />
        <main className="py-8">
          {children}
        </main>
      </body>
    </html>
  );
}