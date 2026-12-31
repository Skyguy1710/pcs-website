export const metadata = {
  title: 'Pixelcraft Solutions (PCS)',
  description: 'Offizielle Website & Bot-Dashboard von Pixelcraft Solutions',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0b0d12', color: '#f3f4f6' }}>
        {children}
      </body>
    </html>
  );
}
