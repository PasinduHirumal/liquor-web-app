import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import useAdminAuthStore from "../stores/adminAuthStore";
import { navigateToWhatsApp } from "../utils/whatsapp";

function Footer() {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAuthenticated
  );

  return (
    <footer className="bg-gray-900 text-gray-400 text-center py-6 px-3 border-t border-gray-800">
      {!isAdminAuthenticated && (
        <div className="mb-3">
          <button
            type="button"
            onClick={() => navigateToWhatsApp()}
            className="btn btn-sm d-inline-flex align-items-center gap-2 text-white fw-semibold px-3 py-2"
            style={{
              backgroundColor: "#16a34a",
              borderColor: "#16a34a",
            }}
          >
            <FaWhatsapp size={18} aria-hidden="true" />
            <span>Inquiry / Chat on WhatsApp</span>
          </button>
        </div>
      )}
      <p className="text-sm">
        © {new Date().getFullYear()} Your Liquor Store. All rights reserved.
      </p>
      <p className="text-xs mt-2">
        Drink responsibly. Alcohol consumption is only for individuals 21+ (or the legal age in your country).
      </p>
    </footer>
  );
}

export default Footer;
