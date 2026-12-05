import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Tynerwebdesign"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "About",
              href: "#about"
            }
          ]}
          primaryButton={{
            text: "Get a Free Preview",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Tynerwebdesign"
          note="Websites that make local businesses look as good as their work. Get a free preview before you commit."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Our Process",
                  href: "#process"
                },
                {
                  text: "About Us",
                  href: "#about"
                }
              ]
            },
            {
              title: "Studio",
              links: [
                {
                  text: "Included Features",
                  href: "#model"
                },
                {
                  text: "Common Questions",
                  href: "#faq"
                },
                {
                  text: "Request Preview",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "tynerwebdesign@gmail.com",
                  href: "mailto:tynerwebdesign@gmail.com"
                },
                {
                  text: "850-324-1934",
                  href: "tel:8503241934"
                },
                {
                  text: "Nationwide Service",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Tynerwebdesign. All rights reserved."
        />
      </footer>
    </div>
  );
}
