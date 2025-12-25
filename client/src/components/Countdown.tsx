import { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { motion } from 'framer-motion';

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let christmas = new Date(currentYear, 11, 25); // Month is 0-indexed (11 = Dec)

      if (now.getTime() > christmas.getTime()) {
        christmas = new Date(currentYear + 1, 11, 25);
      }

      const days = differenceInDays(christmas, now);
      const hours = differenceInHours(christmas, now) % 24;
      const minutes = differenceInMinutes(christmas, now) % 60;
      const seconds = differenceInSeconds(christmas, now) % 60;

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center gap-4 md:gap-8 my-8 text-foreground z-10 relative">
      <TimeUnit value={timeLeft.days} label="Days" />
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <motion.div 
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-accent blur-xl opacity-20 rounded-full"></div>
        <div className="relative bg-secondary/80 backdrop-blur-sm border border-accent/20 w-16 h-16 md:w-24 md:h-24 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-2xl md:text-4xl font-bold font-mono text-accent tabular-nums">
            {value.toString().padStart(2, '0')}
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs md:text-sm font-medium uppercase tracking-wider opacity-80">{label}</span>
    </motion.div>
  );
}
