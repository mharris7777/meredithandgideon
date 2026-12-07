import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { formatTime } from '@/lib/crossword-results';
import './CrosswordCelebration.css';

const colors = ['#E06E3E', '#E8B77D', '#91A18B', '#F8ECDD', '#C98C91'];
const pieces = Array.from({ length: 64 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  backgroundColor: colors[i % colors.length],
  '--drift': `${((i * 53) % 240) - 120}px`,
  '--turn': `${360 + (i % 5) * 180}deg`,
  animationDelay: `${(i % 9) * 0.08}s`,
  animationDuration: `${2.8 + (i % 7) * 0.2}s`,
} as CSSProperties));

type Props = { open: boolean; onOpenChange: (open: boolean) => void; elapsed: number | null };
export default function CrosswordCelebration({ open, onOpenChange, elapsed }: Props) {
  return <>
    {open && createPortal(<div className="crossword-confetti" aria-hidden="true">{pieces.map((style, i) => <i key={i} style={style} />)}</div>, document.body)}
    <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="crossword-celebration">
      <span className="crossword-celebration-heart" aria-hidden="true">♡</span>
      <DialogTitle className="crossword-celebration-title">You did it!</DialogTitle>
      <DialogDescription className="crossword-celebration-description">
        Every answer is correct. You know us by heart!
        <span className="crossword-finish-time">Your time: <strong>{formatTime(elapsed ?? 0)}</strong></span>
        <span className="crossword-time-label">minutes:seconds, including breaks</span>
      </DialogDescription>
      <DialogClose className="btn-outline">Back to the puzzle</DialogClose>
    </DialogContent>
  </Dialog></>;
}
