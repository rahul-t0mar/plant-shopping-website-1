
function ButtonGroup({btn}) {
  return (
    <div>
      {btn?.map((item, i) => (
        <button key={i} className={item.className}>
          {item.text}
        </button>
      ))}
    </div>
  );
}

function PlantCard(props) {
  return (
    <div className={props.className}>
      <div
        className="
          backdrop-blur-md
          bg-white/10
          border
          border-white/20
          rounded-4xl
          shadow-lg
          p-6
          mr-8
          text-white
          mt-15
          h-auto
          cursor-pointer
        "
      >
        <div className={props.arrangeItems}>
          <div><img
            className={props.imgClass}
            src={props.plantPic}
            alt="plant pic"
          /></div>

          <div className={props.textDiv}>
            <h1 className={props.plantNameClass}>{props.plantName}</h1>
            <h2 className={props.plantDetailsClass}>{props.plantDetails}</h2>
            <h2 className="text-2xl text-green-300"> {props.plantPrice}</h2>
            <p className={props.detailsClass}>{props.details}</p>
            <ButtonGroup btn={props.btn} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlantCard;
