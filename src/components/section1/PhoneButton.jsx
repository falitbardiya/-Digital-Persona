import { useState } from "react";
import { Phone } from "lucide-react";

export default function PhoneButton() {
  const [showNumber, setShowNumber] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Phone Number Popup */}
      {showNumber && (
        <div className="mb-3 bg-white text-black px-4 py-2 rounded-lg shadow-lg border font-semibold text-lg">
          +91 98765 43210
        </div>
      )}

      {/* Phone Icon Button */}
      <button
        onClick={() => setShowNumber(!showNumber)}
        className="w-16 h-16 rounded-full bg-black flex items-center justify-center shadow-xl hover:scale-110 transition duration-300"
      >
        <Phone className="w-8 h-8 text-white" />
      </button>
    </div>
  );
}