import confetti from 'canvas-confetti';

export const triggerJoinConfetti = () => {
  try {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#25D366', '#128C7E', '#34D399', '#10B981', '#FFFFFF'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#25D366', '#34D399', '#FBBF24'],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#25D366', '#128C7E', '#60A5FA'],
      });
    }, 200);
  } catch {
    // Graceful fallback
  }
};
