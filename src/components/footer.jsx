import { RiPlantFill } from "react-icons/ri";
function Footer() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-10 w-auto">
      <div className=" container mx-auto px-10 text-white ">
        <h1 className="text-4xl flex items-center gap-2"><RiPlantFill /> Breathe Fresh</h1>
        <p>
          'From lush indoor greens to vibrant outdoor blooms, our plants are
          crafted to thrive and elevate your living environment'
        </p>
      </div>
      <div className="text-white">
        <h3 className="text-4xl">Quick Links</h3>
        <ul className="text-2xl underline">
          <li className="mt-5 hover:scale-101 transition-all duration-200 ease-in-out">
            <a href="">Home</a>
          </li>
          <li className="mt-5 hover:scale-101 transition-all duration-200 ease-in-out">
            <a href="">Types of plants</a>
          </li>
          <li className="mt-5 hover:scale-101 transition-all duration-200 ease-in-out">
            <a href="">Contact</a>
          </li>
          <li className="mt-5 hover:scale-101 transition-all duration-200 ease-in-out">
            <a href="">Privacy</a>
          </li>
        </ul>
      </div>
      <div className="text-white">
        <h3 className="text-3xl mb-9">For every Update:</h3>
        <div className="flex border-2 w-91 rounded-xl focus:backdrop-blur-md transition-all duration-200 ease-in-out">
          <input
            className="text-white placeholder:text-green-100 px-2 rounded-xl border-white focus:backdrop-blur-md"
            type="email"
            placeholder="Enter Email"
          />
          <button
            className="border-white/10 border-2 text-green-900 text-2xl font-bold bg-white p-2 m-1 rounded-xl hover:bg-amber-100 transition-all duration-200 ease-in-out"
            type="submit"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
export default Footer;
