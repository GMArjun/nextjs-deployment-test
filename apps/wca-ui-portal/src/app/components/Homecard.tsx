import { ChevronRight, User, Building2, FileText } from "lucide-react";

interface Props {
  label: string;
  primary?: boolean;
  onClick?: () => void;
}

export default function HomeCard({ label, primary, onClick }: Props) {
  const icon =
    label === "Sole Proprietor" ? (
      <User size={18} />
    ) : label === "Private Limited" ? (
      <Building2 size={18} />
    ) : (
      <FileText size={18} />
    );

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        w-full flex items-center justify-between px-6 py-4 rounded-xl
        border transition-all text-lg cursor-pointer
        ${
          primary
            ? "bg-gxs-homecard-primary text-white border-transparent shadow-lg"
            : "bg-white text-gxs-homecard-primary border-gxs-homecard-border hover:bg-gxs-homecard-primary hover:text-white"
        }
      `}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-lg">{label}</span>
      </div>

      <ChevronRight />
    </button>
  );
}
