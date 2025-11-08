import { FC, useEffect, useState } from 'react';

const prefersDark = () =>
  window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

const getStored = (): 'light' | 'dark' | null => {
  try {
    const v = localStorage.getItem('theme');
    return v === 'dark' || v === 'light' ? v : null;
  } catch {
    return null;
  }
};

const applyTheme = (mode: 'light' | 'dark') => {
  const root = document.documentElement;
  if (mode === 'dark') root.classList.add('dark');
  else root.classList.remove('dark');
};

export const ThemeToggle: FC = () => {
  const [mode, setMode] = useState<'light' | 'dark'>(() => getStored() ?? (prefersDark() ? 'dark' : 'light'));

  useEffect(() => {
    applyTheme(mode);
    try {
      localStorage.setItem('theme', mode);
    } catch {}
  }, [mode]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (!getStored()) {
        const next = media.matches ? 'dark' : 'light';
        setMode(next);
      }
    };
    media.addEventListener?.('change', handler);
    return () => media.removeEventListener?.('change', handler);
  }, []);

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setMode(prev => (prev === 'dark' ? 'light' : 'dark'))}
      className="rounded-full bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30"
    >
      {mode === 'dark' ? (
        // Sun icon
        <svg fill="currentColor" height="20px" width="20px" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
          <path d="M120,40V24a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm0,192v-16a8,8,0,0,1,16,0v16a8,8,0,0,1-16,0ZM40,136H24a8,8,0,0,1,0-16H40a8,8,0,0,1,0,16Zm192,0H216a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16ZM54.63,69.37a8,8,0,0,1,11.31-11.31l11.32,11.31A8,8,0,0,1,66,80.69ZM178.74,193.49a8,8,0,1,1,11.31-11.31l11.32,11.31a8,8,0,0,1-11.32,11.31Zm0-135.8,11.32-11.31a8,8,0,0,1,11.31,11.31L190.05,69.37a8,8,0,1,1-11.31-11.31ZM54.63,186.63l11.32-11.31A8,8,0,1,1,77.26,186.63L66,197.94A8,8,0,1,1,54.63,186.63ZM128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Z" />
        </svg>
      ) : (
        // Moon icon
        <svg fill="currentColor" height="20px" width="20px" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
          <path d="M160.41,55.84a8,8,0,0,1,11.18-11.46,88,88,0,1,1-116.29,116.3A8,8,0,0,1,66,149.52,72,72,0,1,0,160.41,55.84Z" />
        </svg>
      )}
    </button>
  );
};


