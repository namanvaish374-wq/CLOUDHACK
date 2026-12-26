import Link from "next/link";
import { Cloud } from "lucide-react";
export function Brand({ compact = false }: { compact?: boolean }) { return <Link href="/" className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-glow"><Cloud size={19}/></span>{!compact && <span className="font-bold tracking-tight">cloudwise<span className="text-indigo-500">.</span></span>}</Link>; }
