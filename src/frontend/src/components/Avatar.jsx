export const Avatar = ({ text }) => (
  <span
    aria-hidden="true"
    className="flex size-7 shrink-0 items-center justify-center rounded-[5px] bg-[#ececea] text-[11px] font-medium tracking-normal text-muted"
  >
    {text}
  </span>
);
