"use client";

import Image from "next/image";
import HomeCard from "../components/Homecard";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gray-50 flex">
      <div
        className="hidden sm:flex w-1/2 items-center justify-center
                   bg-gxs-welcome-bg bg-no-repeat bg-center bg-contain"
        style={{
          backgroundImage: "url('/images/inventory.jpg')",
        }}
      />
      <div className="w-full sm:w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md px-6">
          <div className="flex justify-center mb-10">
            <Image
              src="/images/gxs_logo_purple.svg"
              alt="GxS Logo"
              width={200}
              height={60}
              className="h-[57px] w-[170px]"
              priority
            />
          </div>

          <div className="space-y-5">
            <HomeCard
              label="Sole Proprietor"
              onClick={() => router.push("/wca/sole-prop/step1")}
            />

            <HomeCard
              label="Private Limited"
              onClick={() => router.push("/wca/pvt-ltd/step1")}
            />

            <HomeCard
              label="Perfios Report Generation"
              onClick={() => router.push("/wca/perfios")}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
