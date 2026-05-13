'use client';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1C0A00',
            color: '#F5ECD7',
            border: '1px solid rgba(201,168,76,0.3)',
          },
        }}
      />
    </ThemeProvider>
  );
}
