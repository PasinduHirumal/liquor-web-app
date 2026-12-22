import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { navigateToWhatsApp } from "../utils/whatsapp";

/**
 * Reusable button that opens a WhatsApp chat for ordering or inquiring.
 */
export default function WhatsAppButton({
  product,
  productType,
  message,
  label = "Inquiry",
  disabled = false,
  fullWidth = true,
  size = "sm",
  className = "",
}) {
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    navigateToWhatsApp({ product, productType, message });
  };

  return (
    <button
      type="button"
      className={`btn ${size === "sm" ? "btn-sm" : ""} ${
        fullWidth ? "w-100" : ""
      } d-inline-flex align-items-center justify-content-center gap-2 ${className}`.trim()}
      onClick={handleClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontWeight: 600,
        whiteSpace: "nowrap",
        backgroundColor: disabled
          ? "#4b5563"
          : hovered
            ? "#128c7e"
            : "#16a34a",
        borderColor: disabled
          ? "#4b5563"
          : hovered
            ? "#128c7e"
            : "#16a34a",
        color: "#ffffff",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
        padding: size === "sm" ? undefined : "0.65rem 1.25rem",
      }}
    >
      <FaWhatsapp size={size === "sm" ? 16 : 20} aria-hidden="true" />
      <span>{disabled ? "Unavailable" : label}</span>
    </button>
  );
}
