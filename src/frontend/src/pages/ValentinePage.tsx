import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Sparkles } from 'lucide-react';
import { ThemeSelector } from '@/components/ThemeSelector';

export default function ValentinePage() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonMoved, setIsNoButtonMoved] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Theme switch animation state
  const [showThemeAnimation, setShowThemeAnimation] = useState(false);

  // Floating hearts animation state
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    // Generate random floating hearts
    const heartArray = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setHearts(heartArray);
  }, []);

  const handleYesClick = () => {
    setShowSuccess(true);
  };

  const handleNoHover = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate random position within container bounds
    const maxX = container.width - button.width - 40;
    const maxY = container.height - button.height - 40;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonMoved(true);
  };

  const handleThemeChange = () => {
    setShowThemeAnimation(true);
    setTimeout(() => {
      setShowThemeAnimation(false);
    }, 800);
  };

  if (showSuccess) {
    return (
      <main className="flex-1 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Theme selector */}
        <div className="absolute top-4 right-4 z-20">
          <ThemeSelector onThemeChanged={handleThemeChange} />
        </div>

        {/* Theme switch animation overlay */}
        {showThemeAnimation && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            <div className="valentine-theme-burst">
              {Array.from({ length: 12 }).map((_, i) => (
                <Heart
                  key={i}
                  className="absolute text-romantic-primary fill-romantic-primary valentine-burst-heart"
                  style={{
                    left: '50%',
                    top: '2rem',
                    animationDelay: `${i * 0.05}s`,
                  }}
                />
              ))}
              {Array.from({ length: 8 }).map((_, i) => (
                <Sparkles
                  key={`sparkle-${i}`}
                  className="absolute text-romantic-accent valentine-burst-sparkle"
                  style={{
                    left: '50%',
                    top: '2rem',
                    animationDelay: `${i * 0.06}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Animated background hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {hearts.map((heart) => (
            <Heart
              key={heart.id}
              className="absolute text-romantic-primary/20 animate-float-up"
              style={{
                left: `${heart.left}%`,
                animationDelay: `${heart.delay}s`,
                fontSize: `${Math.random() * 20 + 20}px`,
              }}
            />
          ))}
        </div>

        <div className="text-center space-y-8 animate-scale-in z-10">
          <div className="space-y-4">
            <div className="flex justify-center">
              <Heart className="w-24 h-24 text-romantic-primary fill-romantic-primary animate-heartbeat" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-romantic-primary animate-fade-in">
              Good choice ❤️
            </h1>
          </div>
          
          <div className="flex justify-center animate-fade-in-delayed">
            <img
              src="/assets/generated/valentine-yes-meme.dim_400x400.png"
              alt="Celebration meme"
              className="rounded-2xl shadow-2xl max-w-sm w-full border-4 border-romantic-primary/20"
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Theme selector */}
      <div className="absolute top-4 right-4 z-20">
        <ThemeSelector onThemeChanged={handleThemeChange} />
      </div>

      {/* Theme switch animation overlay */}
      {showThemeAnimation && (
        <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
          <div className="valentine-theme-burst">
            {Array.from({ length: 12 }).map((_, i) => (
              <Heart
                key={i}
                className="absolute text-romantic-primary fill-romantic-primary valentine-burst-heart"
                style={{
                  left: '50%',
                  top: '2rem',
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <Sparkles
                key={`sparkle-${i}`}
                className="absolute text-romantic-accent valentine-burst-sparkle"
                style={{
                  left: '50%',
                  top: '2rem',
                  animationDelay: `${i * 0.06}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Animated background hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {hearts.map((heart) => (
          <Heart
            key={heart.id}
            className="absolute text-romantic-primary/10 animate-float-up"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
              fontSize: `${Math.random() * 20 + 15}px`,
            }}
          />
        ))}
      </div>

      <div
        ref={containerRef}
        className="relative w-full max-w-2xl mx-auto text-center space-y-12 z-10"
      >
        {/* Question */}
        <div className="space-y-6 animate-fade-in">
          <div className="flex justify-center gap-2">
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse" />
            <Heart className="w-16 h-16 text-romantic-accent fill-romantic-accent animate-pulse" style={{ animationDelay: '0.2s' }} />
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-romantic-primary leading-tight">
            Will you be my Valentine?
          </h1>
          
          <p className="text-xl md:text-2xl text-romantic-text/80 font-medium">
            Choose wisely... 💕
          </p>
        </div>

        {/* Buttons */}
        <div className="relative h-32 flex items-center justify-center gap-6">
          {/* Yes Button */}
          <Button
            onClick={handleYesClick}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-accent text-white font-bold text-xl px-12 py-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 animate-fade-in-delayed"
          >
            <Heart className="w-6 h-6 mr-2 fill-white" />
            Yes! 💖
          </Button>

          {/* No Button - moves on hover */}
          <Button
            ref={noButtonRef}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            variant="outline"
            size="lg"
            className={`font-bold text-xl px-12 py-8 rounded-full shadow-lg border-2 border-romantic-primary/30 text-romantic-text hover:bg-romantic-primary/5 transition-all duration-300 ${
              isNoButtonMoved ? 'absolute' : ''
            } animate-fade-in-delayed`}
            style={
              isNoButtonMoved
                ? {
                    left: `${noButtonPosition.x}px`,
                    top: `${noButtonPosition.y}px`,
                    transition: 'all 0.3s ease-out',
                  }
                : {}
            }
          >
            No 😢
          </Button>
        </div>

        {/* Hint text */}
        <p className="text-sm text-romantic-text/60 italic animate-fade-in-delayed-more">
          Hint: The "No" button is a bit shy... 😊
        </p>
      </div>
    </main>
  );
}
