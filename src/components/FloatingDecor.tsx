import { MochiStrawberry, MochiMango, MochiPeach, MochiGrapes } from './MochiIllustrations';

export function FloatingDecor({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <MochiStrawberry className="absolute top-10 left-[5%] w-20 h-20 opacity-20 animate-float-slow" />
      <MochiMango className="absolute top-32 right-[8%] w-16 h-16 opacity-20 animate-float" />
      <MochiPeach className="absolute bottom-20 left-[12%] w-24 h-24 opacity-15 animate-float-delayed" />
      <MochiGrapes className="absolute bottom-32 right-[5%] w-20 h-20 opacity-20 animate-float-slow" />
    </div>
  );
}
