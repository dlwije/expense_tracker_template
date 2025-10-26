// components/AppLayout.tsx
import React from "react";
import NavBar from "@/components/expense_tracker/NavBar";
import Footer from "@/components/expense_tracker/Footer";

interface AppLayoutProps {
  children: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  className?: string;
  showNavbar?: boolean;
  showFooter?: boolean;
}

const FrontAppLayoutTemplate: React.FC<AppLayoutProps> = ({
  children,
  breadcrumbs,
  showNavbar = true,
  showFooter = true,
  className = "",
  ...props
}) => {
  return (
    <div className={`app-layout ${className}`} {...props}>
      {/* Navbar */}
      {showNavbar && <NavBar />}

      {/* Breadcrumbs */}
      {breadcrumbs && (
        <header>
          <nav className="breadcrumbs">{breadcrumbs}</nav>
        </header>
      )}

      {/* Main Content */}
      <main className="main-content">{children}</main>

      {/* Footer */}
      {showFooter && <Footer />}
    </div>
  );
};

export default FrontAppLayoutTemplate;
