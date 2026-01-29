export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-bold">
            <span className="text-primary">RED</span> CITY
          </span>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <a href="#o-strezniku" className="hover:text-primary transition-colors">
            O strežniku
          </a>
          <a href="#zakaj-mi" className="hover:text-primary transition-colors">
            Zakaj mi
          </a>
          <a href="#pravila" className="hover:text-primary transition-colors">
            Pravila
          </a>
          <a href="#kontakt" className="hover:text-primary transition-colors">
            Kontakt
          </a>
        </nav>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Red City Roleplay. Vse pravice pridržane.
        </p>
      </div>
    </footer>
  )
}
