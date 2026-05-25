export const metadata = {
  title: "Health Platform",
  description: "منصة صحية",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body>
        {children}
      </body>
    </html>
  );
}
