import { useEffect, useMemo, useState } from 'react';
import { GRADIENT_THEMES, ThemeContext } from './themeConfig';

const STORAGE_KEY = 'praveen-portfolio-gradient';

export function ThemeProvider({ children }) {
  const [gradientId, setGradientId] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && GRADIENT_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return GRADIENT_THEMES[0].id;
  });

  // Default true so the attached universe video background autoplays on load;
  // toggling the modern street lights switches between Universe Video and Normal 3D Gradient mode.
  const [universeMode, setUniverseMode] = useState(true);

  const activeGradient = useMemo(
    () => GRADIENT_THEMES.find((t) => t.id === gradientId) || GRADIENT_THEMES[0],
    [gradientId]
  );

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(activeGradient.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, activeGradient.id);
    } catch {
      // Ignore storage errors
    }
  }, [activeGradient]);

  const toggleUniverseMode = () => setUniverseMode((prev) => !prev);

  const value = useMemo(
    () => ({
      gradientId,
      setGradientId,
      activeGradient,
      gradients: GRADIENT_THEMES,
      universeMode,
      setUniverseMode,
      toggleUniverseMode,
    }),
    [gradientId, activeGradient, universeMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
