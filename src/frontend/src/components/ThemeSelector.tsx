import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/contexts/theme';
import { getThemeList, THEMES, ThemeId } from '@/lib/themes';
import { Palette } from 'lucide-react';

interface ThemeSelectorProps {
  onThemeChanged?: () => void;
}

export function ThemeSelector({ onThemeChanged }: ThemeSelectorProps = {}) {
  const { currentTheme, setTheme } = useTheme();
  const themes = getThemeList();

  const handleThemeChange = (themeId: ThemeId) => {
    setTheme(themeId);
    onThemeChanged?.();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 bg-background/80 backdrop-blur-sm border-romantic-primary/30 hover:bg-romantic-primary/10"
        >
          <Palette className="w-4 h-4" />
          <span className="hidden sm:inline">{THEMES[currentTheme].emoji} {THEMES[currentTheme].name}</span>
          <span className="sm:hidden">{THEMES[currentTheme].emoji}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {themes.map((theme) => (
          <DropdownMenuItem
            key={theme.id}
            onClick={() => handleThemeChange(theme.id as ThemeId)}
            className={`cursor-pointer ${
              currentTheme === theme.id ? 'bg-romantic-primary/10 font-semibold' : ''
            }`}
          >
            <span className="mr-2">{theme.emoji}</span>
            {theme.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
