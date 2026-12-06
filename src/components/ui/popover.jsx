import React, { createContext, useContext, useEffect, useRef } from "react";
const PopoverContext = createContext(null);

export function Popover({ open, onOpenChange, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event) => { if (!ref.current?.contains(event.target)) onOpenChange(false); };
    const escape = (event) => { if (event.key === "Escape") { onOpenChange(false); ref.current?.querySelector("button")?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open, onOpenChange]);
  return <PopoverContext.Provider value={{ open, onOpenChange }}><div ref={ref} className="relative">{children}</div></PopoverContext.Provider>;
}
export function PopoverTrigger({ asChild, children }) {
  const { open, onOpenChange } = useContext(PopoverContext);
  const props = { onClick: () => onOpenChange(!open), "aria-expanded": open };
  return asChild ? React.cloneElement(children, props) : <button type="button" {...props}>{children}</button>;
}
export function PopoverContent({ children, className = "", align, side, avoidCollisions, ...props }) {
  const { open } = useContext(PopoverContext);
  if (!open) return null;
  return <div className={`absolute left-0 top-full z-50 mt-1 rounded-md border border-border bg-popover p-2 text-popover-foreground shadow-md ${className}`} {...props}>{children}</div>;
}
export default Popover;