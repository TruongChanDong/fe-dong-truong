import React, { forwardRef } from "react";

// Sử dụng forwardRef để chuyển tiếp ref
const InputInfo = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ ...props }, ref) => {
  return (
    <input
      ref={ref}
      className="w-full h-[75px] rounded-xl p-4 border-solid border-2 border-[#9f9f9f] mt-6"
      {...props} // Chuyển tiếp các props từ react-hook-form
    />
  );
});

export default InputInfo;
