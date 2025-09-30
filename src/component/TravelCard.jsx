const TravelCard = (props) => {
  return (
      <div className="classname flex p-3 mb-3 max-w-2xl mx-auto">
        <img src={props.imageUrl} alt={props.title} className="travel-img size-48 rounded-xl object-cover" />  
        <div className="travel-info ml-4">
            <p className="flex items-center  ">
            <span className=" flex items-center  text-red-500 uppercase font-bold tracking-widest  ">📍 {props.location}</span>  
            <a href={props.googleMapsUrl} className=' ml-2 underline text-blue-600'> View on Google Maps</a>  
            </p>
            <h2 className='font-bold text-3xl '>{props.title}</h2>  
            <p className="date font-semibold">{props.startDate} - {props.endDate}</p> 
            <p className="des " >{props.description}</p> 
        </div>
      </div>
  )
}

export default TravelCard
