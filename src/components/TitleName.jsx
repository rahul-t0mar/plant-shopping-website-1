function TitleName(props){
    return (
        <div className={props.className}>
            <h1 className="w-auto">{props.name}</h1>
        </div>
    )
}

export default TitleName