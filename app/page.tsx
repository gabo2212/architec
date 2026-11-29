import Link from "next/link";
import BlackHole from "@/components/ui/black-hole";

export default function LandingPage() {
  return (
    <div className="fixed inset-0 h-screen w-screen overflow-hidden bg-black">
      <BlackHole />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end px-6 pb-16 text-center sm:pb-24">
        <p className="tape-title text-[clamp(2rem,7vw,5.5rem)]">
          THE 2011 JUPITER INCIDENT
        </p>
        <p className="mt-3 font-[family-name:var(--font-crt)] text-sm tracking-[0.35em] text-[#ff1a1a]">
          FINAL AUDIO LOG · FLT 14A
        </p>
        <Link href="/desk" className="tape-enter pointer-events-auto mt-8">
          ENTER THE INCIDENT
        </Link>
      </div>
    </div>
  );
}
