import React from "react";

const FormCard: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-xs p-6 max-w-2xl">
    {children}
  </div>
);

export default FormCard;
