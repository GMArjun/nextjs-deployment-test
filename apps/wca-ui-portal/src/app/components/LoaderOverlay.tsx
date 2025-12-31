"use client";

import React from "react";

interface LoaderOverlayProps {
  isLoading: boolean;
  className?: string;
}

export const LoaderOverlay: React.FC<LoaderOverlayProps> = ({
  isLoading,
  className = "",
}) => {
  if (!isLoading) return null;

  return (
    <div
      className={`absolute inset-0 z-10 flex items-center justify-center 
      bg-gxs-milkyway-100/60 backdrop-blur-xs transition-opacity duration-300 
      ${className}`}
    >
      <div className="relative h-12 w-12">
        {/* Outer Spinner */}
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-gxs-nebula-100 border-t-transparent" />

        {/* Inner Reverse Spinner */}
        <div className="absolute inset-[6px] animate-[spin_1.2s_linear_infinite_reverse] rounded-full border-4 border-gxs-cosmos-100 border-t-transparent" />
      </div>
    </div>
  );
};
