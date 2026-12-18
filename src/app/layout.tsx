import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BriefReady Stop Guessing. Start Building with Clarity.',
  description: 'AI-powered requirement clarification. Transform vague client requests into clear, actionable project briefs.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#FAFAFC' }}>
        {children}
      </body>
    </html>
  );
}
