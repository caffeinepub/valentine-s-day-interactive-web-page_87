import { Heart } from 'lucide-react';
import ValentinePage from './pages/ValentinePage';
import { ThemeProvider } from './contexts/theme';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <ValentinePage />
        <footer className="py-6 text-center text-sm text-romantic-text/70">
          <p className="flex items-center justify-center gap-1">
            © 2026. Built with <Heart className="w-4 h-4 text-romantic-primary fill-romantic-primary animate-pulse" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-romantic-primary hover:text-romantic-accent transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
