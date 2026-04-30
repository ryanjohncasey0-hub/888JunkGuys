export const metadata = {
  title: '888JunkGuys | Chicagoland Junk Removal',
  description:
    '888JunkGuys provides fast, affordable, and reliable junk removal services across the Chicagoland area.',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
