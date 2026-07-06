import './globals.css';
import Header from '../components/Header/Header';
import WhatsappButton from '../components/WhatsappButton/WhatsappButton'; // <-- Import the new component

export const metadata = {
  title: 'TshirtFactory.es | Premium Custom Apparel Architecture',
  description: 'Enterprise-grade high-fidelity custom t-shirts, polo variations, and localized high-impact print management.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Header />
        <main>
          {children}
        </main>
        
        {/* Global Sticky WhatsApp Button — Har page par niche right side dikhega */}
        <WhatsappButton />
      </body>
    </html>
  );
}


























// import './globals.css';
// import Header from '@/components/Header/Header';

// export const metadata = {
//   title: 'TshirtFactory.es | Premium Custom Apparel Architecture',
//   description: 'Enterprise-grade high-fidelity custom t-shirts, polo variations, and localized high-impact print management.',
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <Header />
//         <main>
//           {children}
//         </main>
//       </body>
//     </html>
//   );
// }

































// import './globals.css';
// import Header from '@/components/Header/Header';

// export const metadata = {
//   title: 'TshirtFactory.es | Premium Custom Apparel Architecture',
//   description: 'Enterprise-grade high-fidelity custom t-shirts, polo variations, and localized high-impact print management.',
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <Header />
//         <main style={{ pt: 'var(--header-height)' }}>
//           {children}
//         </main>
//       </body>
//     </html>
//   );
// }
