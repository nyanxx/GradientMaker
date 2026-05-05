import Link from "next/link";

export default function Header() {
  return (
    <header>
      <nav>
        <Link href="/">
          <p className="text-lg font-semibold text-center py-2 bg-zinc-50 shadow-sm cursor-default">
            Gradient Maker
          </p>
        </Link>
      </nav>
    </header>
  );
}
