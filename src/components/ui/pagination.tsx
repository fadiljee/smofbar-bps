import React, { useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from './button';

interface PaginationBarProps {
  currentPage: number;
  lastPage: number;
  total?: number;
  onPageChange: (page: number) => void;
}

export function PaginationBar({
  currentPage,
  lastPage,
  total,
  onPageChange,
}: PaginationBarProps) {
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(lastPage, currentPage + 2);
    for (let i = start; i <= end; i += 1) {
      pages.push(i);
    }
    return pages;
  }, [currentPage, lastPage]);

  if (lastPage <= 1) {
    return total !== undefined ? (
      <div className="pt-4 border-t border-[#DCE5F0] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#526075] tabular-nums">
        <span>Total {total} data</span>
        <span>Halaman 1 dari 1</span>
      </div>
    ) : null;
  }

  return (
    <div className="pt-4 border-t border-[#DCE5F0] flex flex-wrap items-center justify-between gap-3">
      <p className="text-[12px] text-[#526075] tabular-nums">
        Halaman {currentPage} dari {lastPage}
        {total !== undefined ? ` (${total} data)` : ''}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        >
          <ChevronLeft aria-hidden="true" className="size-3.5" />
          <span>Sebelumnya</span>
        </Button>

        {pageNumbers[0] > 1 && (
          <>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onPageChange(1)}
              className="min-w-11 sm:min-w-9 tabular-nums"
            >
              1
            </Button>
            {pageNumbers[0] > 2 && <span className="px-1 text-[12px] text-[#526075]">...</span>}
          </>
        )}

        {pageNumbers.map((num) => (
          <Button
            key={num}
            size="sm"
            variant={num === currentPage ? 'default' : 'outline'}
            onClick={() => onPageChange(num)}
            aria-current={num === currentPage ? 'page' : undefined}
            className="min-w-11 sm:min-w-9 tabular-nums"
          >
            {num}
          </Button>
        ))}

        {pageNumbers[pageNumbers.length - 1] < lastPage && (
          <>
            {pageNumbers[pageNumbers.length - 1] < lastPage - 1 && (
              <span className="px-1 text-[12px] text-[#526075]">...</span>
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={() => onPageChange(lastPage)}
              className="min-w-11 sm:min-w-9 tabular-nums"
            >
              {lastPage}
            </Button>
          </>
        )}

        <Button
          size="sm"
          variant="outline"
          disabled={currentPage >= lastPage}
          onClick={() => onPageChange(Math.min(lastPage, currentPage + 1))}
        >
          <span>Berikutnya</span>
          <ChevronRight aria-hidden="true" className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
