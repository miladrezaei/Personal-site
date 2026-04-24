import './globals.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'Milad Rezaei Jahed',
  description:
    'Personal website of Milad Rezaei Jahed, site designer and Front-end Developer',
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className='antialiased'>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

// import { Geist, Geist_Mono } from 'next/font/google';
// import './globals.css';
// import Header from '../../components/Header';
// import Footer from '../../components/Footer';

// const geistSans = Geist({
//   variable: '--font-geist-sans',
//   subsets: ['latin'],
// });

// const geistMono = Geist_Mono({
//   variable: '--font-geist-mono',
//   subsets: ['latin'],
// });

// export const metadata = {
//   title: 'Milad Rezaei jahed',
//   description:
//     'Personal website of Milad Rezaei Jahed, site designer and developer',
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang='en'>
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         <Header />
//         {children}
//         <Footer />
//       </body>
//     </html>
//   );
// }
