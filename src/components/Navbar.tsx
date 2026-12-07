import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  LayoutDashboard,
  Wallet,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";
import FeeStatusModal from "./FeeStatusModal";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [feeModalOpen, setFeeModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";
  const solidNav = scrolled || open || !isHome;

  const dashboardUrl =
    import.meta.env.VITE_DASHBOARD_URL ||
    (window.location.hostname === "localhost"
      ? "http://localhost:3000/login"
      : "https://admin.premiumcomputerclasses.in/login");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const handleNavClick = (href: string) => {
    setOpen(false);
    if (href.startsWith("/#")) {
      if (location.pathname === "/") {
        const el = document.querySelector(href.replace("/", ""));
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(href);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidNav
          ? "bg-navy/95 backdrop-blur-md shadow-lg border-b border-cream-light/10"
          : "bg-gradient-to-b from-navy/75 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6 xl:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 min-w-0">
          <img
            src={logo}
            alt="Premium Computer Classes"
            className="h-10 sm:h-11 w-auto rounded-full shrink-0 ring-2 ring-light-teal/30"
          />
          <span className="font-display text-sm sm:text-base xl:text-lg font-bold text-cream-light whitespace-nowrap">
            Premium Computer Classes
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`relative whitespace-nowrap text-sm font-medium transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:bg-light-teal after:transition-all after:duration-300 ${
                  isActive
                    ? "text-cream-light after:w-full"
                    : "text-cream-light/80 hover:text-cream-light after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 xl:gap-3 lg:flex shrink-0">
          <a
            href="tel:+919583778772"
            title="Call +91 9583778772"
            className="flex h-9 w-9 2xl:h-auto 2xl:w-auto items-center justify-center gap-1.5 rounded-full border border-cream-light/20 2xl:border-0 text-sm text-cream-light/85 hover:text-light-teal hover:bg-cream-light/10 2xl:hover:bg-transparent transition whitespace-nowrap"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span className="hidden 2xl:inline">+91 9583778772</span>
          </a>

          <button
            type="button"
            onClick={() => setFeeModalOpen(true)}
            className="whitespace-nowrap rounded-full border border-light-teal/50 bg-light-teal/15 px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold text-cream-light transition-all hover:bg-light-teal/30 flex items-center gap-1.5 cursor-pointer shrink-0"
            title="Check your course fee & payment balance"
          >
            <Wallet className="h-4 w-4 text-light-teal shrink-0" />
            <span>Check Fee Status</span>
          </button>

          <a
            href={dashboardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full bg-light-teal px-4 xl:px-5 py-2 text-xs xl:text-sm font-semibold text-navy transition-all hover:scale-105 hover:shadow-lg flex items-center gap-1.5 shrink-0"
            title="Open Admin CRM Dashboard Login"
          >
            <LayoutDashboard className="h-4 w-4 shrink-0" />
            <span>Dashboard Login</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-cream-light/25 bg-cream-light/10 text-cream-light transition hover:bg-cream-light/20 lg:hidden shrink-0"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-cream-light/10 bg-navy/98 backdrop-blur-xl shadow-2xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 space-y-4">
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <button
                      key={link.label}
                      onClick={() => handleNavClick(link.href)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                        isActive
                          ? "bg-light-teal/20 text-light-teal border border-light-teal/30"
                          : "text-cream-light/85 hover:bg-cream-light/10 hover:text-cream-light"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-60" />
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-cream-light/10 pt-4 space-y-3">
                <a
                  href="tel:+919583778772"
                  className="flex items-center justify-center gap-2 rounded-xl border border-cream-light/15 bg-cream-light/5 px-4 py-2.5 text-sm font-medium text-cream-light/90 hover:bg-cream-light/10 transition"
                >
                  <Phone className="h-4 w-4 text-light-teal" />
                  <span>Call Us: +91 9583778772</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setFeeModalOpen(true);
                    }}
                    className="rounded-xl border border-light-teal/50 bg-light-teal/15 px-4 py-3 text-center text-sm font-semibold text-cream-light flex items-center justify-center gap-2 hover:bg-light-teal/25 transition"
                  >
                    <Wallet className="h-4 w-4 text-light-teal" />
                    Check Fee Status
                  </button>

                  <a
                    href={dashboardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-light-teal px-4 py-3 text-center text-sm font-semibold text-navy flex items-center justify-center gap-2 hover:opacity-95 transition shadow-md"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard Login
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <FeeStatusModal
        open={feeModalOpen}
        onClose={() => setFeeModalOpen(false)}
      />
    </motion.nav>
  );
};

export default Navbar;
