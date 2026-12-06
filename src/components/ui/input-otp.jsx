import React, { createContext, forwardRef, useContext } from "react";
const OTPContext = createContext("");

const InputOTP = forwardRef(({ value = "", onChange, onComplete, maxLength = 6, children, className = "", containerClassName = "", ...props }, ref) => (
  <OTPContext.Provider value={value}>
    <div className={`relative inline-flex ${containerClassName}`}>
      <input {...props} ref={ref} value={value} maxLength={maxLength} inputMode="numeric" pattern="[0-9]*" aria-label={props["aria-label"] || "Verification code"}
        className={`absolute inset-0 z-10 h-full w-full cursor-text opacity-0 ${className}`}
        onChange={(event) => {
          const next = event.target.value.replace(/\D/g, "").slice(0, maxLength);
          onChange?.(next);
          if (next.length === maxLength && next !== value) onComplete?.(next);
        }} />
      <div aria-hidden="true" className="pointer-events-none flex gap-2">{children}</div>
    </div>
  </OTPContext.Provider>
));
InputOTP.displayName = "InputOTP";
export function InputOTPGroup({ className = "", ...props }) {
  return <div className={`flex gap-1 ${className}`} {...props} />;
}
export function InputOTPSlot({ index, className = "", ...props }) {
  const value = useContext(OTPContext);
  return <div className={`flex h-11 w-10 items-center justify-center rounded-md border border-input bg-background text-lg ${className}`} {...props}>{value[index] || ""}</div>;
}
export { InputOTP };
export default InputOTP;