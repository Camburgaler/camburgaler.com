import Link from "next/link";

export type NavbarLink = {
    href: string;
    label: string;
};

// Nav links styled like the "Home" link on /lhc: an h2 wrapping a Link.
export default function Navbar({ links }: { links: NavbarLink[] }) {
    return (
        <nav className="row center" style={{ gap: "15px" }}>
            {links.map((link) => (
                <h2 key={link.href} style={{ margin: 0 }}>
                    <Link href={link.href}>{link.label}</Link>
                </h2>
            ))}
        </nav>
    );
}
