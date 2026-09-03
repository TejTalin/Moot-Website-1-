import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <h3 className="text-lg">Meridian Moot Court Society</h3>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            The moot court and dispute resolution committee of Ashgrove National
            Law University. Since 2016.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Find your way around</p>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>
              <Link to="/moots" className="hover:text-accent">
                Our moots
              </Link>
            </li>
            <li>
              <Link to="/resources" className="hover:text-accent">
                Rulebook &amp; resources
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-accent">
                Register a team
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-accent">
                Say hello
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Get in touch</p>
          <p className="mt-3 text-muted-foreground">
            meridian@ashgrovenlu.edu
            <br />
            Ashgrove National Law University, Ashgrove
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-wrap justify-between gap-3 py-5 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Meridian Moot Court Society.
            Student-run.
          </p>
          <p>
            This website is informational only and does not constitute
            advertising or solicitation.
          </p>
        </div>
      </div>
    </footer>
  );
}
