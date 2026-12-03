import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PaginationMeta } from '@/types/dream2dev';

type AdminPaginationProps = {
    meta: PaginationMeta;
    onPageChange: (page: number) => void;
};

export function AdminPagination({ meta, onPageChange }: AdminPaginationProps) {
    if (meta.last_page <= 1) {
        return null;
    }

    return (
        <nav
            aria-label="Pagination"
            className="flex flex-col items-center justify-between gap-3 border-t border-[#00B8F8]/15 pt-4 text-xs text-slate-400 sm:flex-row"
        >
            <p>
                Showing{' '}
                <span className="font-medium text-slate-200">
                    {meta.from ?? 0}
                </span>
                –
                <span className="font-medium text-slate-200">
                    {meta.to ?? 0}
                </span>{' '}
                of{' '}
                <span className="font-medium text-slate-200">{meta.total}</span>
            </p>

            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={meta.current_page <= 1}
                    onClick={() => onPageChange(meta.current_page - 1)}
                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-slate-200 hover:bg-[#1D2340] disabled:opacity-40"
                >
                    <ChevronLeft className="mr-1 h-3.5 w-3.5" />
                    Previous
                </Button>
                <span className="px-2 text-slate-300">
                    Page {meta.current_page} of {meta.last_page}
                </span>
                <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={meta.current_page >= meta.last_page}
                    onClick={() => onPageChange(meta.current_page + 1)}
                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-slate-200 hover:bg-[#1D2340] disabled:opacity-40"
                >
                    Next
                    <ChevronRight className="ml-1 h-3.5 w-3.5" />
                </Button>
            </div>
        </nav>
    );
}
