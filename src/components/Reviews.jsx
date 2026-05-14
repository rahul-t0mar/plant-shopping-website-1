import { FaRegStar, FaRegStarHalf } from "react-icons/fa";


function Reviews(props) {
    let Stars=[]
    
    function renderStars(){
        for(let i=0; i<props.fullStars; i++){
            Stars.push(<FaRegStar key={i} />)
        }
        if(props.halfStar){
            Stars.push(<FaRegStarHalf key="half"/>)
        }
        return Stars;
    }

  return (
    <div className={props.className}>    
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-4xl  p-6 text-white w-[400px] ">
      <div className=" flex items-center  m-auto">
        <img
          className="h-18 rounded-full mr-6"
          src={props.profilePic}
          alt="profile pic"
        />
        <div>
            <h1 className="pl-2.5 text-3xl">{props.name}</h1>
            <span className="flex gap-1 text-yellow-400 text-xl">{renderStars()}</span>
        </div>
        
      </div>
      <div>
        <p className="text-left mt-3 text-xl">{props.message}</p>
      </div>
    </div> </div>

  );
}

export default Reviews;
