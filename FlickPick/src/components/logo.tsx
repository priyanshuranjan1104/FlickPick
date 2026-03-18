import {cn} from '@/lib/utils';

export function Logo({
  className,
  iconOnly = false,
}: {
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground shadow-lg">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="z-10"
        >
          <path
            d="M8 5L19 12L8 19V5Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        <div className="absolute inset-0 border-2 border-white/20 rounded-lg" />
        <div className="absolute top-1 left-1 w-1 h-1 bg-white/40 rounded-full" />
        <div className="absolute bottom-1 right-1 w-1 h-1 bg-white/40 rounded-full" />
      </div>
      {!iconOnly && (
        <span className="text-2xl font-black tracking-tighter text-foreground">
          Flick<span className="text-primary">Pick</span>
        </span>
      )}
    </div>
  );
}
