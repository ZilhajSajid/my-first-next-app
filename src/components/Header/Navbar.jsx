import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-center py-5">
      <Link href="/" className="px-5">
        Home
      </Link>
      <Link href="/products" className="px-5">
        Products
      </Link>
      <Link href="/about" className="px-5">
        About
      </Link>
      <Link href="/login" className="px-5">
        Log in
      </Link>
      <Link href="/register" className="px-5">
        Register
      </Link>
    </div>
  );
};

export default Navbar;
