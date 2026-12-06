/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useState } from 'react';

// Tracks whether the first-visit intro has finished, so the hero can time its
// entrance to the moment the intro curtain lifts.
const IntroContext = createContext({ done: true, finish: () => {} });

const KEY = 'go-intro-seen';

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // Only on the homepage, once per browser session.
  const onHome = !window.location.hash || window.location.hash === '#/' || window.location.hash === '#';
  if (!onHome) return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return true;
  }
}

export function IntroProvider({ children }) {
  const [play] = useState(shouldPlayIntro);
  const [done, setDone] = useState(!play);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable: the intro simply plays again next visit */
    }
    setDone(true);
  }, []);

  return (
    <IntroContext.Provider value={{ play, done, finish }}>{children}</IntroContext.Provider>
  );
}

export const useIntro = () => useContext(IntroContext);
