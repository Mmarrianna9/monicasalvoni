import React from "react";

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  className = "",
  target,
  rel,
}) {
  const baseClasses =
    "inline-flex items-center justify-center font-sans font-semibold text-sm sm:text-base px-6 py-3 rounded-full transition-all duration-200 cursor-pointer select-none";

  const variants = {
    primary:
      "bg-logo-primary hover:bg-logo-dark text-logo-white shadow-sm hover:shadow-md",
    clay:
      "bg-logo-dark hover:bg-logo-primary text-logo-white shadow-sm hover:shadow-md",
    outline:
      "border-2 border-logo-primary text-logo-dark hover:bg-logo-light/30 hover:border-logo-dark",
  };

  const combinedClasses = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={combinedClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
}