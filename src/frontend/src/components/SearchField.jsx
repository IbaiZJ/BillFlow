import { useId, useRef } from "react";

export const SearchField = ({ value, onChange, placeholder }) => {
  const id = useId();
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange("");
    inputRef.current.focus();
  };

  return (
    // The red line (::after) grows from the left when the field has the focus
    <div
      role="search"
      className="group relative flex h-[43px] items-center gap-2.5 border-b border-[#b9b9b9] after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-200 after:ease-out focus-within:after:scale-x-100"
    >
      <label htmlFor={id} className="cursor-text text-[#38383b] group-focus-within:text-red">
        <span className="sr-only">{placeholder}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current [stroke-linecap:round]">
          <circle cx="10" cy="10" r="7" strokeWidth="1.5" />
          <path d="M15.5 15.5 21 21" strokeWidth="2.2" />
        </svg>
      </label>

      <input
        ref={inputRef}
        id={id}
        type="search"
        autoComplete="off"
        maxLength={100}
        placeholder={`${placeholder}…`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-[218px] min-w-0 bg-transparent font-serif text-lg leading-[1.35] text-ink caret-red outline-none placeholder:text-muted max-md:flex-1 [&::-webkit-search-cancel-button]:hidden"
      />

      <button
        type="button"
        aria-label="Clear search"
        onClick={handleClear}
        className={`grid size-[22px] shrink-0 cursor-pointer place-items-center rounded-[5px] text-muted hover:bg-[#f4f4f4] hover:text-ink ${
          value ? "" : "invisible"
        }`}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-none stroke-current stroke-[1.5]">
          <path d="m3 3 10 10M13 3 3 13" />
        </svg>
      </button>
    </div>
  );
};
