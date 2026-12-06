import React, { forwardRef } from "react";

const Label = forwardRef(({ className = "", ...props }, ref) => (
  <label ref={ref} className={`text-sm font-medium leading-none peer-disabled:opacity-70 ${className}`} {...props} />
));
Label.displayName = "Label";
export { Label };
export default Label;