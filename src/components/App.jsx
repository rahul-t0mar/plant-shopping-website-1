import Navbar from "./Navbar";
import Reviews from "./Reviews";
import {
  BuyNowPlant,
  PopularPlant1,
  BestOfo2,
  PopularPlant2,
  TopSellingPlant1,
  TopSellingPlant2,
  TopSellingPlant3,
  TopSellingPlant4,
  TopSellingPlant5,
  TopSellingPlant6,
} from "./CustomPlantCard";
import TitleName from "./TitleName";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import Footer from "./footer";

function App() {
  return (
    <div>
      <Navbar className="fixed top-0" />
      <div>
        <div className="flex w-full h-auto justify-between">
          <Reviews
            className="mt-10 mx-5"
            profilePic="/images/default-profile-pic.jpg"
            name="Mathew M."
            fullStars={4}
            halfStar={true}
            message="I can't express how thrilled I am about my new plants! They bring such a fresh and vibrant energy to my home."
          />

          <TitleName
            className="text-8xl bg-gradient-to-r from-green-300 to-pink-500 bg-clip-text text-transparent font-handlee mt-5"
            name="Breathe Fresh"
          />
          <BuyNowPlant />
        </div>
        <div className="relative w-fit mx-auto mt-10">
          <span className="absolute top-0 left-0 w-15 h-8 border-t-4 border-l-4 border-green-400 rounded-[10px]"></span>
          <span className="absolute bottom-0 right-0 w-15 h-8 border-b-4 border-r-4 border-green-400 rounded-[10px]"></span>

          <TitleName
            className="text-5xl text-white text-center px-6 py-3"
            name="Our Trendy Plants"
          />
        </div>
        <PopularPlant1 />
        <PopularPlant2 />
        <div className="relative w-fit mx-auto mt-10">
          <span className="absolute top-0 left-0 w-15 h-8 border-t-4 border-l-4 border-green-400 rounded-[10px]"></span>
          <span className="absolute bottom-0 right-0 w-15 h-8 border-b-4 border-r-4 border-green-400 rounded-[10px]"></span>

          <TitleName
            className="text-5xl text-white text-center px-6 py-3"
            name="Our Top Selling Plants"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-auto gap-4">
          <TopSellingPlant1 />
          <TopSellingPlant2 />
          <TopSellingPlant3 />
          <TopSellingPlant4 />
          <TopSellingPlant5 />
          <TopSellingPlant6 />
        </div>
        <div className="relative w-fit mx-auto mt-10">
          <span className="absolute top-0 left-0 w-15 h-8 border-t-4 border-l-4 border-green-400 rounded-[10px]"></span>
          <span className="absolute bottom-0 right-0 w-15 h-8 border-b-4 border-r-4 border-green-400 rounded-[10px]"></span>

          <TitleName
            className="text-5xl text-white text-center px-6 py-3"
            name="Customer Review"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <Reviews
            className="mt-10 mx-5  mb-10"
            profilePic="/images/profile2.jpg"
            name="James White"
            fullStars={4}
            halfStar={true}
            message="Just got my hands on some absolutely awesome plants, and I couldn't be happier!"
          />
          <Reviews
            className="mt-10 mx-5  mb-10"
            profilePic="/images/profile3.jpg"
            name="Alisha Ward"
            fullStars={4}
            halfStar={true}
            message="Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home."
          />
          <Reviews
            className="mt-10 mx-5  mb-10"
            profilePic="/images/profile4.jpg"
            name="Bloom Patrick"
            fullStars={4}
            halfStar={true}
            message="It's like bringing a little piece of nature indoors. Definitely worth the investment-my plant collection has never looked better!"
          />
        </div>
        <div className="relative w-fit mx-auto mt-10">
          <span className="absolute top-0 left-0 w-15 h-8 border-t-4 border-l-4 border-green-400 rounded-[10px]"></span>
          <span className="absolute bottom-0 right-0 w-15 h-8 border-b-4 border-r-4 border-green-400 rounded-[10px]"></span>

          <TitleName
            className="text-5xl text-white text-center px-6 py-3"
            name="Our Best o2"
          />
        </div>
        <BestOfo2 />
        <div className="flex justify-center items-center gap-7">
          <PiDotsThreeOutlineFill className="my-20 text-white scale-300" />
          <PiDotsThreeOutlineFill className="my-20 text-white scale-300" />
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
