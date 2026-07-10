const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const NavLinks = ({ onClick = () => {}, className = "" }) => {
  return (
    <>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          onClick={onClick}
          className={`relative text-sm font-medium text-muted hover:text-white transition-colors duration-300 group ${className}`}
        >
          {link.label}
          <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-accent-blue to-accent-cyan transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </>
  );
};

export default NavLinks;
