import { useEffect } from 'react';
import { useAppSelector } from '@/store/hooks';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { mode } = useAppSelector((state) => state.theme);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(mode);
  }, [mode]);

  return <>{children}</>;
};
