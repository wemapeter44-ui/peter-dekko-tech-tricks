import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
  return (
    <Link
      href="/products"
      className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
    >
      <ArrowLeft size={14} aria-hidden="true" />
      Back to products
    </Link>
  );
}