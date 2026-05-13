import { ChevronLeft, ChevronRight } from "lucide-react";
import { paginate, cn } from "../../utils";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = paginate(page, totalPages);

  return (
    <nav className="flex items-center justify-center gap-1 py-6" aria-label="Pagination">
      <Btn onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page">
        <ChevronLeft size={16} />
      </Btn>
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`e-${i}`} className="w-9 text-center text-gray-400 text-sm select-none">…</span>
        ) : (
          <Btn key={p} onClick={() => onChange(p)} active={p === page}>{p}</Btn>
        )
      )}
      <Btn onClick={() => onChange(page + 1)} disabled={page === totalPages} aria-label="Next page">
        <ChevronRight size={16} />
      </Btn>
    </nav>
  );
}

function Btn({ children, onClick, disabled, active, ...rest }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "min-w-[36px] h-9 px-2 rounded-xl text-sm font-medium transition-all",
        active && "bg-brand-600 text-white shadow-md",
        !active && !disabled && "text-gray-700 hover:bg-gray-100 border border-gray-200",
        disabled && "text-gray-300 cursor-not-allowed border border-gray-100"
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
