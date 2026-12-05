"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export const SearchBar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    setQuery("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && !query) close();
      }}
      onKeyDown={(e) => e.key === "Escape" && close()}
      className={`flex h-10 items-center overflow-hidden rounded-md border transition-all duration-300 ease-out ${
        isOpen ? "w-72 border-border-subtle" : "w-10 border-transparent"
      }`}
    >
      <button
        type={isOpen ? "submit" : "button"}
        aria-label="جستجو"
        onClick={() => !isOpen && setIsOpen(true)}
        className="flex size-10 shrink-0 items-center justify-center text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
      >
        <Search strokeWidth={1.4} />
      </button>

      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="جستجوی محصول..."
        tabIndex={isOpen ? 0 : -1}
        className={`min-w-0 flex-1 bg-transparent text-sm outline-none transition-opacity duration-300 ${
          isOpen ? "opacity-100 delay-100" : "pointer-events-none opacity-0"
        }`}
      />

      <button
        type="button"
        aria-label="بستن جستجو"
        onClick={close}
        tabIndex={isOpen ? 0 : -1}
        className={`flex size-10 shrink-0 items-center justify-center text-text-secondary transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <X size={18} strokeWidth={1.4} />
      </button>
    </form>
  );
};
