import { Suspense } from 'react';

interface LazyWrapperProps {
  children: React.ReactNode;
}

export function LazyWrapper({ children }: LazyWrapperProps) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-full min-h-[200px]">
          <div className="animate-spin text-muted-foreground">Loading...</div>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}
