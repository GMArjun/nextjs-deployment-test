"use client";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  {
    title: "Sole Proprietor",
    steps: [
      { name: "Step 1: BRCS", path: "/wca/sole-prop/step1" },
      { name: "Step 2: CBS", path: "/wca/sole-prop/step2" },
      { name: "Step 3: Bank Statements", path: "/wca/sole-prop/step3" },
      { name: "Step 4: NOA", path: "/wca/sole-prop/step4" },
      { name: "Step 5: Decision Engine", path: "/wca/sole-prop/step5" },
    ],
  },
  {
    title: "Private Limited",
    steps: [
      { name: "Step 1: BRCS", path: "/wca/pvt-ltd/step1" },
      { name: "Step 2: CBS", path: "/wca/pvt-ltd/step2" },
      { name: "Step 3: Bank Statements", path: "/wca/pvt-ltd/step3" },
      { name: "Step 4: NOA", path: "/wca/pvt-ltd/step4" },
      { name: "Step 5: Decision Engine", path: "/wca/pvt-ltd/step5" },
    ],
  },
  {
    steps: [{ name: "Perfios Report Generation", path: "/wca/perfios" }],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gxs-milkyway-300 flex flex-col sticky top-14 h-[calc(100vh-56px)] text-sm">
      {/* Scrollable Menu */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gxs-nebula-100 scrollbar-track-transparent">
        {sections.map((section) => (
          <div key={section.title ?? "perfios"} className="p-3">
            {section.title && (
              <p className="font-semibold mb-2">{section.title}</p>
            )}

            <ul className="space-y-1">
              {section.steps.map((step) => {
                const active = pathname === step.path;
                const isPerfios = !section.title;

                return (
                  <li key={step.name}>
                    <Link
                      href={step.path}
                      className={`block px-3 py-2 rounded-md border text-sm transition 
                ${isPerfios ? "font-semibold" : ""}
                ${
                  active
                    ? "bg-gxs-nebula-500 text-white border-gxs-nebula-500"
                    : "hover:bg-gxs-milkyway-300 border-transparent"
                }`}
                    >
                      {step.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Logout - fixed bottom */}
      <Link
        href="/api/auth/cognito/logout"
        className="p-4 border-t border-gxs-milkyway-300 text-sm flex items-center text-gray-600 cursor-pointer hover:text-gxs-nebula-500 shrink-0"
      >
        <LogOut className="w-4 h-4 mr-2 text-sm" /> Log Out
      </Link>
    </aside>
  );
}
