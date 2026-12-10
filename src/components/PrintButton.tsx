'use client';

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="cursor-pointer rounded-md border border-rule px-4 py-2 text-base font-medium text-ink hover:border-ink print:hidden"
    >
      {label}
    </button>
  );
}
