import Link from "next/link";

function NavItem({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition"
    >
      {/* Icon: chỉ hiện khi màn nhỏ */}
      <span>{icon}</span>

      {/* Text: chỉ hiện khi màn lớn */}
      <span className="hidden md:inline">{label}</span>
    </Link>
  );
}
export default NavItem;
