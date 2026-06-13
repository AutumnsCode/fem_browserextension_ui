import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const Header = () => {
  return ( 
    <header className="shadow-header bg-header py-2 sm:py-3 px-3 sm:px-4border border-header-border rounded-2.5 sm:rounded-5 flex justify-between items-center">
      <Logo />
      <ThemeToggle />
    </header>
   );
}
 
export default Header;