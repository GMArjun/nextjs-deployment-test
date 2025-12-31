"use client";
import { useState } from "react";

export default function ToggleButton({ label }: { label: string }) {
  const [active, setActive] = useState(false);

  return (
    <div
      className="flex items-center gap-2 cursor-pointer"
      onClick={() => setActive(!active)}
    >
      <label className="text-sm font-semibold">{label}</label>
      <div
        className={`w-5 h-5 border-2 rounded-full transition ${
          active
            ? "bg-gxs-nebula-500 border-gxs-nebula-500"
            : "border-gxs-nebula-500"
        }`}
      ></div>
    </div>
  );
}
