import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 100);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isPaused, isGameOver, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
    generateFood();
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="mb-4 flex justify-between items-end w-full max-w-[400px]">
        <div 
          className="text-neon-magenta font-pixel text-2xl glitch-text"
          data-text={`SCORE: ${score.toString().padStart(6, '0')}`}
        >
          SCORE: {score.toString().padStart(6, '0')}
        </div>
        <div className="text-neon-cyan font-terminal text-lg tracking-widest border-b border-dashed border-neon-cyan/50">
          {isPaused ? 'SYSTEM_HALTED' : 'CORE_ACTIVE'}
        </div>
      </div>

      <div 
        className="relative glitch-border bg-black/80 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Screen Tear Effect */}
        <div className="screen-tear" />
        <div className="screen-tear" style={{ animationDelay: '1.5s' }} />

        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(var(--color-neon-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-neon-cyan) 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }} 
        />

        {/* Snake Body */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ x: segment.x * 20, y: segment.y * 20 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="absolute w-5 h-5"
            style={{
              backgroundColor: i === 0 ? 'var(--color-neon-cyan)' : 'var(--color-neon-magenta)',
              boxShadow: `0 0 10px ${i === 0 ? 'var(--color-neon-cyan)' : 'var(--color-neon-magenta)'}`,
              zIndex: snake.length - i
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 180, 270, 360]
          }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="absolute w-5 h-5 bg-neon-yellow"
          style={{ 
            left: food.x * 20, 
            top: food.y * 20,
            boxShadow: '0 0 15px var(--color-neon-yellow)'
          }}
        />

        {/* Game Over Overlay */}
        <AnimatePresence>
          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-50"
            >
              <h2 className="text-neon-magenta font-pixel text-2xl mb-8 glitch-text">SYSTEM_CRITICAL</h2>
              <p className="text-neon-cyan font-terminal text-xl mb-4">FINAL_SCORE: {score}</p>
              <button 
                onClick={resetGame}
                className="px-6 py-2 glitch-border text-neon-cyan font-pixel text-xs hover:bg-neon-cyan hover:text-black transition-colors"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Overlay */}
        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 z-40"
            >
              <button 
                onClick={() => setIsPaused(false)}
                className="px-8 py-4 glitch-border bg-black text-neon-cyan font-pixel text-sm hover:scale-105 transition-transform"
              >
                START_SEQUENCE
              </button>
              <p className="mt-4 text-neon-magenta font-terminal text-sm opacity-70">USE ARROWS TO NAVIGATE</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
