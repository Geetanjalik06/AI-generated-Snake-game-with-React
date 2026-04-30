import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from '../constants';
import { Target, RefreshCw, Play, CircleAlert } from 'lucide-react';

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection('RIGHT');
    setNextDirection('RIGHT');
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction !== 'DOWN') setNextDirection('UP');
        break;
      case 'ArrowDown':
        if (direction !== 'UP') setNextDirection('DOWN');
        break;
      case 'ArrowLeft':
        if (direction !== 'RIGHT') setNextDirection('LEFT');
        break;
      case 'ArrowRight':
        if (direction !== 'LEFT') setNextDirection('RIGHT');
        break;
      case ' ':
        setIsPaused(prev => !prev);
        break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };
      setDirection(nextDirection);

      switch (nextDirection) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [isGameOver, isPaused, food, nextDirection, generateFood]);

  useEffect(() => {
    const gameInterval = setInterval(moveSnake, speed);
    return () => clearInterval(gameInterval);
  }, [moveSnake, speed]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Matrix-style Grid
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0); ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize); ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
    }

    // Food (Jarring Magenta)
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(
      food.x * cellSize + 2,
      food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );

    // Snake (Sharp Cyan)
    ctx.shadowBlur = 0;
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#0ff' : 'rgba(0, 255, 255, 0.4)';
      ctx.fillRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );
      // Glitch detail
      if (Math.random() > 0.98 && index === 0) {
          ctx.fillStyle = '#ff00ff';
          ctx.fillRect(segment.x * cellSize - 4, segment.y * cellSize, cellSize, 2);
      }
    });

  }, [snake, food]);

  return (
    <div id="snake-container" className="flex flex-col items-center gap-8 p-10 bg-black border-2 border-cyan-500/30 relative">
      <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-pink-500 -translate-x-2 -translate-y-2" />
      <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-cyan-500 translate-x-2 -translate-y-2" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-cyan-500 -translate-x-2 translate-y-2" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-pink-500 translate-x-2 translate-y-2" />

      <div className="flex w-full justify-between items-end border-b border-cyan-500/20 pb-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500 group-hover:glitch-cyan">Current_Score</span>
          <span className="text-5xl font-black italic tracking-tighter leading-none glitch-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-[0.3em] text-pink-500">Peak_Intelligence</span>
          <div className="flex items-center gap-2">
            <Target size={16} className="text-pink-500" />
            <span className="text-3xl font-bold tracking-tighter glitch-magenta">{highScore.toString().padStart(4, '0')}</span>
          </div>
        </div>
      </div>

      <div className="relative group p-1 bg-cyan-500/10">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="w-full max-w-[400px] aspect-square rounded-none border border-cyan-500/50 bg-black cursor-none block screen-tear"
          id="game-canvas"
        />

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm z-50"
            >
              {isGameOver ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center gap-6"
                >
                  <CircleAlert size={64} className="text-pink-500 animate-pulse" />
                  <h2 className="text-6xl font-black text-pink-500 uppercase tracking-tighter italic glitch-magenta">
                    CRITICAL_FAIL
                  </h2>
                  <p className="text-cyan-400 font-mono text-sm uppercase tracking-widest">
                    SYSTEM_HALTED // SCORE_LOGGED: {score}
                  </p>
                  <button
                    onClick={resetGame}
                    className="mt-4 px-12 py-4 bg-pink-500 text-black font-black uppercase tracking-widest hover:bg-white transition-all transform hover:skew-x-[-12deg]"
                  >
                    REBOOT_SIM()
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="flex flex-col items-center gap-4"
                >
                  <h2 className="text-4xl font-black text-cyan-400 uppercase tracking-[0.2em] glitch-cyan italic">Buffered</h2>
                  <p className="text-pink-500 font-mono text-[10px] uppercase tracking-[0.4em]">Awaiting Input Sequence</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="mt-6 w-20 h-20 border-2 border-cyan-400 text-cyan-400 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition-all group"
                  >
                    <Play size={40} fill="currentColor" className="group-hover:scale-125 transition-transform" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-x-12 gap-y-4 w-full text-[10px] uppercase tracking-[0.2em] opacity-40 border-t border-cyan-500/10 pt-4">
        <div className="flex justify-between items-center">
            <span>Input: Arrows</span>
            <div className="w-8 h-px bg-cyan-500" />
        </div>
        <div className="flex justify-between items-center text-pink-500">
            <span>Buffer: Space</span>
            <div className="w-8 h-px bg-pink-500" />
        </div>
        <div className="flex justify-between items-center">
            <span>Grid_ID: 0x4FF</span>
            <div className="w-8 h-px bg-cyan-500" />
        </div>
        <div className="flex justify-between items-center">
            <span>Mode: Terminal</span>
            <div className="w-8 h-px bg-cyan-500" />
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
