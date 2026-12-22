import toast from "react-hot-toast";

/**
 * Normalize a phone number into digits-only international format for wa.me links.
 * Strips non-digit characters and any leading "00" international dial prefix.
 */
export const normalizeWhatsAppNumber = (rawNumber) => {
  if (!rawNumber) return "";
  return String(rawNumber).replace(/\D/g, "").replace(/^00/, "");
};

export const getProductDisplayPrice = (product) => {
  if (!product) return 0;
  if (Number(product.discount_percentage) > 0) {
    return Number(
      product.selling_price ?? product.marked_price ?? product.price ?? 0
    );
  }
  return Number(
    product.marked_price ?? product.selling_price ?? product.price ?? 0
  );
};

export const buildProductWhatsAppMessage = (product, productType) => {
  if (!product) {
    return "Hello! I would like to make an inquiry on bothale.com.";
  }

  const resolvedType =
    productType || (product.is_liquor === false ? "other" : "liquor");
  const productId = product.product_id || product.id;
  const price = getProductDisplayPrice(product);

  const lines = [
    "Hello! I would like to inquire about this product on bothale.com:",
    `Product: ${product.name || "Product"}`,
    `Price: Rs. ${price.toFixed(2)}`,
  ];

  if (product.volume) {
    lines.push(`Volume: ${product.volume}ml`);
  }

  if (product.weight) {
    lines.push(`Weight: ${product.weight}g`);
  }

  if (product.category_id?.name) {
    lines.push(`Category: ${product.category_id.name}`);
  }

  if (productId && typeof window !== "undefined") {
    const path =
      resolvedType === "other"
        ? `/other-products/${productId}`
        : `/products/${productId}`;
    lines.push(`Link: ${window.location.origin}${path}`);
  }

  return lines.join("\n");
};

export const buildWhatsAppUrl = ({
  message,
  product,
  productType,
  phoneNumber,
} = {}) => {
  const digits = normalizeWhatsAppNumber(
    phoneNumber ?? import.meta.env.VITE_WHATSAPP_NUMBER
  );
  if (!digits) return null;

  const text =
    message ??
    (product
      ? buildProductWhatsAppMessage(product, productType)
      : "Hello! I would like to make an inquiry on bothale.com.");

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
};

export const navigateToWhatsApp = (options = {}) => {
  const url = buildWhatsAppUrl(options);

  if (!url) {
    console.error(
      "WhatsApp number is not configured. Set VITE_WHATSAPP_NUMBER in web-frontend/.env."
    );
    toast.error(
      "WhatsApp number is not configured. Please set VITE_WHATSAPP_NUMBER."
    );
    return false;
  }

  window.open(url, "_blank", "noopener,noreferrer");
  return true;
};
