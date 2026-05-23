import './globals.css';

export const metadata = {
  title: 'Uttam Kumar Mishra | Full Stack Developer',
  description:
    'Premium futuristic portfolio for Uttam Kumar Mishra, full stack developer and AI application builder.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
