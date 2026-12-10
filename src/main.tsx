import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { resolveBinderRouteFromUrl } from './data/studioData';
import { ensureActivePageFontsLoaded } from './data/typographySystem';

const initialRoute = resolveBinderRouteFromUrl();
ensureActivePageFontsLoaded(initialRoute.pageId);

createRoot(document.getElementById('root')!).render(<App />);
