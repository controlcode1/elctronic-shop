import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

export const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-slate-200 dark:bg-slate-800", className)}
      {...props}
    />
  );
};

export const ProductSkeleton = () => (
  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
    <Skeleton className="aspect-[4/5] rounded-none" />
    <div className="p-4 space-y-3">
      <div className="flex justify-between">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-10" />
      </div>
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-6 w-1/3" />
    </div>
  </div>
);
