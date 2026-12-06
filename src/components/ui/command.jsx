import React, { createContext, useContext, useState } from "react";
const CommandContext = createContext(null);
function itemValues(children) {
  return React.Children.toArray(children).flatMap((child) => !React.isValidElement(child) ? [] : child.type === CommandItem ? [child.props.value] : itemValues(child.props.children));
}
export function Command({ children, filter = (value, query) => value.toLowerCase().includes(query.toLowerCase()), className = "" }) {
  const [query, setQuery] = useState("");
  const empty = !itemValues(children).some((value) => filter(value, query));
  return <CommandContext.Provider value={{ query, setQuery, filter, empty }}><div className={className} onKeyDown={(event) => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    const controls = [...event.currentTarget.querySelectorAll("input, button")];
    const index = controls.indexOf(document.activeElement);
    const next = (index + (event.key === "ArrowDown" ? 1 : -1) + controls.length) % controls.length;
    event.preventDefault(); controls[next]?.focus();
  }}>{children}</div></CommandContext.Provider>;
}
export function CommandInput({ onValueChange, className = "", ...props }) {
  const { query, setQuery } = useContext(CommandContext);
  return <input {...props} autoFocus value={query} onChange={(event) => { setQuery(event.target.value); onValueChange?.(event.target.value); }} className={`w-full border-b border-border bg-transparent px-3 py-2 text-sm outline-none ${className}`} />;
}
export function CommandList({ children }) { return <div className="max-h-60 overflow-y-auto">{children}</div>; }
export function CommandGroup({ children }) { return <div role="group" className="p-1">{children}</div>; }
export function CommandEmpty({ children }) { return useContext(CommandContext).empty ? <p className="p-3 text-sm">{children}</p> : null; }
export function CommandItem({ value, onSelect, children, className = "" }) {
  const { query, filter } = useContext(CommandContext);
  if (!filter(value, query)) return null;
  return <button type="button" onClick={() => onSelect?.(value)} className={`flex w-full items-center rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent focus:bg-accent ${className}`}>{children}</button>;
}
export default Command;