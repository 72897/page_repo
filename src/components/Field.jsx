import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Field = ({ label, type = "text", ...input }) => {
  const [visible, setVisible] = useState(false);
  const [caps, setCaps] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="w-full">
      <label>
        <span className="block text-sm mb-1">
          {label} <sup className="text-pink-200">*</sup>
        </span>
        <span className="relative block">
          <input
            required
            type={visible ? "text" : type}
            className="bg-richblack-800 text-richblack-5 w-full p-3 border-b-2 border-blue-500 rounded-md"
            onKeyUp={(event) => setCaps(isPassword && Boolean(event.getModifierState?.("CapsLock")))}
            onBlur={() => setCaps(false)}
            {...input}
          />
          {isPassword && (
            <button
              type="button"
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => setVisible(!visible)}
              className="absolute right-3 top-3 text-richblack-100"
            >
              {visible ? <FaEye fontSize={24} /> : <FaEyeSlash fontSize={24} />}
            </button>
          )}
        </span>
      </label>
      {caps && <p role="status" className="text-sm text-yellow-50 mt-1">Caps lock is on</p>}
    </div>
  );
};

export default Field;
