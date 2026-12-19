import React from "react";

/**
 * Content image wrapper. Sizes to its container and keeps a stable object fit,
 * so uploaded and generated images never stretch a layout.
 */
export default function Image({
  src,
  alt = "",
  className = "",
  fittingType = "fill",
  focalPointX = 0.5,
  focalPointY = 0.5,
  ...props
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: `${focalPointX * 100}% ${focalPointY * 100}%` }}
      className={`${fittingType === "fit" ? "object-contain" : "object-cover"} ${className}`}
      {...props}
    />
  );
}

export { Image };