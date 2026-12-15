import Link from "next/link";
import { KalmioMark } from "@/components/kalmio-mark";

export function BrandLink() {
  return (
    <Link href="/" className="mb-7 flex w-full items-center justify-center gap-2.5" aria-label="Kalmio home">
      <KalmioMark className="size-9 shrink-0 drop-shadow-sm" />
      <span className="text-xl font-semibold tracking-tight">Kalmio</span>
    </Link>
  );
}
