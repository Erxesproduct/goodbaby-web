import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GOODBABY Mongolia — GB & Happy Dino Албан ёсны дэлгүүр',
  description:
    'GB & Happy Dino брэндийн хүүхдийн тэрэг, автомашины аюулгүйн суудал, саатуулагч, хоолны ширээ болон нярайн хэрэгслийн Монгол дахь албан ёсны онлайн дэлгүүр.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className={`${inter.className} min-h-screen antialiased`}>
        <StoreProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartCheckoutDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
