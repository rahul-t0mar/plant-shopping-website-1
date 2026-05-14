import { BsCart2 } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";

function Navbar() {
  return (
<header>
  <nav className="backdrop-blur-md
          bg-white/10
          border
          border-white/20
          shadow-lg
          p-6
          text-white px-4 h-16 text-3xl has-hover:backdrop-blur-lg">
    <ul className="flex items-center h-full">
      <li className="mr-auto transition-transform duration-300 ease-in-out hover:scale-105 ">
        <a href="">Home</a>
      </li>

      <li className="mr-auto transition-transform duration-300 ease-in-out  hover:scale-105">
        <a href="">Categories</a>
      </li>

      <li className="ml-4 transition-transform duration-300 ease-in-out  hover:scale-105">
        <a href=""><BsCart2 /></a>
      </li>

      <li className="ml-4 transition-transform duration-300 ease-in-out  hover:scale-105">
        <a href=""><CgProfile /></a>
      </li>
    </ul>
  </nav>
</header>
  );
}

export default Navbar;