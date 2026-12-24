import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { headerCta, mainNav, type NavLink } from "@/content/site";
import { Logo } from "./Logo";

const navLinkClass =
  "relative inline-flex items-center gap-1 py-2 text-sm font-medium text-navy outline-hidden transition-colors hover:text-teal focus-visible:text-teal after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-teal after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100 data-[status=active]:text-teal data-[status=active]:after:scale-x-100 data-[state=open]:text-teal data-[state=open]:after:scale-x-100";

function hashProps(link: NavLink) {
  return link.hash ? { hash: link.hash } : {};
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="AVENOR home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 xl:flex">
          {mainNav.map((item) =>
            item.children ? (
              <DropdownMenu key={item.label} modal={false}>
                <DropdownMenuTrigger
                  className={navLinkClass}
                  data-status={
                    item.to === pathname || item.children.some((child) => child.to === pathname)
                      ? "active"
                      : undefined
                  }
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" sideOffset={18} className="w-72 p-2">
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.label} asChild className="cursor-pointer p-0">
                      <Link
                        to={child.to}
                        {...hashProps(child)}
                        className="flex flex-col items-start gap-0.5 rounded-sm px-3 py-2.5"
                      >
                        <span className="text-sm font-semibold text-navy">{child.label}</span>
                        {child.description ? (
                          <span className="text-xs text-muted-foreground">{child.description}</span>
                        ) : null}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                activeOptions={{ exact: true }}
                className={navLinkClass}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="lg" className="hidden px-6 font-semibold xl:inline-flex">
            <Link to={headerCta.to}>{headerCta.label}</Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="xl:hidden" aria-label="Open menu">
                <Menu className="size-5! text-navy" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto p-0">
              <SheetHeader className="border-b border-border px-6 py-5 text-left">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
                <Logo />
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
                {mainNav.map((item) => (
                  <div key={item.label} className="border-b border-border py-1">
                    <Link
                      to={item.to}
                      activeOptions={{ exact: true }}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 font-display text-base font-semibold text-navy data-[status=active]:text-teal"
                    >
                      {item.label}
                    </Link>
                    {item.children ? (
                      <div className="mb-3 flex flex-col border-l-2 border-teal/30 pl-4">
                        {item.children
                          .filter((child) => child.to !== item.to || child.hash)
                          .map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              {...hashProps(child)}
                              onClick={() => setMobileOpen(false)}
                              data-status={child.to === pathname ? "active" : undefined}
                              className="py-2 text-sm text-foreground/80 hover:text-teal data-[status=active]:font-semibold data-[status=active]:text-teal"
                            >
                              {child.label}
                            </Link>
                          ))}
                      </div>
                    ) : null}
                  </div>
                ))}
                <Button asChild size="xl" className="mt-6 w-full">
                  <Link to={headerCta.to} onClick={() => setMobileOpen(false)}>
                    {headerCta.label}
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
