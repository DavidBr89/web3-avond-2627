import { NavLink, type NavLinkProps } from "react-router";
import { cn } from "../lib/cn";

const StyledNavLink = ({ className, ...props }: NavLinkProps) => {
  return (
    <NavLink
      {...props}
      className={(state) =>
        cn(
          state.isActive ? "underline underline-offset-4" : "text-gray-500",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
};

export default StyledNavLink;
