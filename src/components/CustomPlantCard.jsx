import { BsCart2 } from "react-icons/bs";
import { GrNext } from "react-icons/gr";

import PlantCard from "./PlantCard";

function BuyNowPlant() {
  const buttons = [
    {
      text: "Buy Now",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl hover:cursor-pointer",
    },
  ];
  return (
    <PlantCard
      className="w-[400px] h-auto pb-4 mt-36 hover:scale-105 transition-all duration-300 ease-in-out"
      imgClass="w-65  absolute -top-45 left-2/3 -translate-x-1/2"
      plantPic="/images/Cactus-plant-2.png"
      plantName="Cactus"
      plantNameClass="text-4xl font-bold"
      textDiv="flex flex-col gap-3"
      arrangeItems="flex items-center gap-6"
      plantTextClass="text-4xl font-bold"
      plantPrice=" Just ₹ 349"
      btn={buttons}
    />
  );
}

function PopularPlant1() {
  const btns = [
    {
      text: "Explore",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer",
    },
    {
      text: <BsCart2 />,
      className: "ml-5 scale-150",
    },
  ];
  return (
    <PlantCard
      className="w-[90%] m-auto h-auto hover:scale-101 transition-all duration-300 ease-in-out pb-10"
      imgClass="w-110 absolute -top-45 left-2/3"
      plantPic="/images/sansevieria.png"
      plantName="For Your Desk Decorations"
      plantNameClass="text-4xl font-bold"
      textDiv="flex flex-col gap-3"
      arrangeItems="flex items-center gap-6"
      plantTextClass="text-4xl font-bold"
      plantPrice="₹ 450"
      details="I recently added a beautiful desk decoration plant to my workspace and it has made such a positive difference"
      btn={btns}
    />
  );
}
function PopularPlant2() {
  const btns = [
    {
      text: "Explore",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer",
    },
    {
      text: <BsCart2 />,
      className: "ml-5 scale-150",
    },
  ];
  return (
    <PlantCard
      className="w-[90%] m-auto h-auto hover:scale-101 transition-all duration-300 ease-in-out pb-10 mt-30"
      imgClass="w-90  absolute -top-45 left-1/20"
      plantPic="/images/aglaonema.png"
      arrangeItems="relative flex items-center"
      plantName="For Your Desk Decorations"
      plantNameClass="text-4xl font-bold"
      textDiv="flex flex-col gap-3 ml-140"
      plantTextClass="text-4xl font-bold"
      plantPrice="₹ 300"
      details="I recently added a beautiful desk decoration plant to my workspace and it has made such a positive difference"
      btn={btns}
    />
  );
}


function TopSellingPlant1(){
 const buttons = [
    {
      text : "₹ 450",
      className: "text-white text-[22px] mr-5"
    },    {
      text: "Buy Now",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer ml-35",
    },
  ];
  return (
    <PlantCard
      className="w-[400px] h-auto pb-4 mt-36 hover:scale-105 transition-all duration-300 ease-in-out m-15"
      imgClass="w-110  absolute -top-45 p-auto"
      plantPic="/images/sansevieria.png"
      plantName="Sansevieria Plant"
      plantNameClass="text-3xl font-bold"
      textDiv="mt-25"
      arrangeItems="content-center"
      plantTextClass="text-3xl font-bold"
      plantDetailsClass="text-[20px] w-82 text-green-200"
      plantDetails="It is a popular indoor plant admired for its striking appearance and low-maintenance nature."
      btn={buttons}
    />
  );
}
function TopSellingPlant2(){
 const buttons = [
    {
      text : "₹ 259",
      className: "text-white text-[22px] mr-5"
    },    {
      text: "Buy Now",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer ml-35",
    },
  ];
  return (
    <PlantCard
      className="w-[400px] h-auto pb-4 mt-36 hover:scale-105 transition-all duration-300 ease-in-out m-15"
      imgClass="w-55 drop-shadow-2xl absolute -top-45 ml-9"
      plantPic="/images/Cactus-plant-2.png"
      plantName="Cactus Plant"
      plantNameClass="text-3xl font-bold"
      textDiv="mt-25"
      arrangeItems="content-center"
      plantTextClass="text-3xl font-bold"
      plantDetailsClass="text-[20px] w-82 text-green-200"
      plantDetails="It is known for their ability to thrive in arid environments."
      btn={buttons}
    />
  );
}
function TopSellingPlant3(){
 const buttons = [
    {
      text : "₹ 380",
      className: "text-white text-[22px] mr-5"
    },    {
      text: "Buy Now",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer ml-35",
    },
  ];
  return (
    <PlantCard
      className="w-[400px] h-auto pb-4 mt-36 hover:scale-105 transition-all duration-300 ease-in-out m-15"
      imgClass="w-100 drop-shadow-2xl absolute -top-60 pr-15"
      plantPic="/images/plantain-lily.png"
      plantName="Plantain Lily Plant"
      plantNameClass="text-3xl font-bold"
      textDiv="mt-25"
      arrangeItems="content-center"
      plantTextClass="text-3xl font-bold"
      plantDetailsClass="text-[20px] w-82 text-green-200"
      plantDetails="Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes."
      btn={buttons}
    />
  );
}
function TopSellingPlant4(){
 const buttons = [
    {
      text : "₹ 400",
      className: "text-white text-[22px] mr-5"
    },    {
      text: "Buy Now",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer ml-35",
    },
  ];
  return (
    <PlantCard
      className="w-[400px] h-auto pb-4 mt-36 hover:scale-105 transition-all duration-300 ease-in-out m-15"
      imgClass="scale-110 drop-shadow-2xl absolute -top-32"
      plantPic="/images/swiss-cheese-plant.png"
      plantName="Swiss Cheese Plant"
      plantNameClass="text-3xl font-bold"
      textDiv="mt-25"
      arrangeItems="content-center"
      plantTextClass="text-3xl font-bold"
      plantDetailsClass="text-[20px] w-82 text-green-200"
      plantDetails="It is tropical houseplant known for its distinctive, perforated leaves."
      btn={buttons}
    />
  );
}
function TopSellingPlant5(){
 const buttons = [
    {
      text : "₹ 300",
      className: "text-white text-[22px] mr-5"
    },    {
      text: "Buy Now",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer ml-35",
    },
  ];
  return (
    <PlantCard
      className="w-[400px] h-auto pb-4 mt-36 hover:scale-105 transition-all duration-300 ease-in-out m-15"
      imgClass="w-90 drop-shadow-2xl absolute -top-58"
      plantPic="/images/aglaonema.png"
      plantName="Aglaonema Plant"
      plantNameClass="text-3xl font-bold"
      textDiv="mt-25"
      arrangeItems="content-center"
      plantTextClass="text-3xl font-bold"
      plantDetailsClass="text-[20px] w-82 text-green-200"
      plantDetails="It is a popular indoor plant admired for its striking appearance and low-maintenance nature."
      btn={buttons}
    />
  );
}
function TopSellingPlant6(){
 const buttons = [
    {
      text : "₹ 359",
      className: "text-white text-[22px] mr-5"
    },    {
      text: "Buy Now",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer ml-35",
    },
  ];
  return (
    <PlantCard
      className="w-[400px] h-auto pb-4 mt-36 hover:scale-105 transition-all duration-300 ease-in-out m-15"
      imgClass="w-90 drop-shadow-2xl absolute -top-55"
      plantPic="/images/agave-plant.png"
      plantName="Agave Plant"
      plantNameClass="text-3xl font-bold"
      textDiv="mt-25"
      arrangeItems="content-center"
      plantTextClass="text-3xl font-bold"
      plantDetailsClass="text-[20px] w-82 text-green-200"
      plantDetails="It is a popular indoor plant admired for its striking appearance and low-maintenance nature."
      btn={buttons}
    />
  );
}
function BestOfo2() {
  const btns = [
    {
      text: "Explore",
      className:
        "backdrop-blur-md bg-white/10 text-1xl border border-white/20 px-3 text-white rounded-4xl shadow-lg hover:cursor-pointer",
    },
    {
      text: <GrNext />,
      className: "ml-5 scale-150",
    },
  ];
  return (
    <PlantCard
      className="w-[90%] m-auto h-auto hover:scale-101 transition-all duration-300 ease-in-out pb-10"
      imgClass="w-120 absolute -top-45 left-2/3"
      plantPic="/images/aglaonema.png"
      plantName="We Have Small And Best O2 Plants Collections"
      plantNameClass="text-4xl font-bold"
      plantDetailsClass="text-[20px] w-182 text-green-200"
      plantDetails="Oxygen-producing plants, often referred to as 'O2 plants' are those that release oxygen into the atmosphere through the process of photosynthesis "
      textDiv="flex flex-col gap-3"
      arrangeItems="flex items-center gap-6"
      plantTextClass="text-4xl font-bold"
      detailsClass="text-[20px] w-182 text-green-200"
      details="Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe."
      btn={btns}
    />
  );
}


export { BuyNowPlant, PopularPlant1, PopularPlant2, TopSellingPlant1, TopSellingPlant2, TopSellingPlant3, TopSellingPlant4, TopSellingPlant5, TopSellingPlant6, BestOfo2 };
