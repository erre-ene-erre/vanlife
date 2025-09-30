import { useOutletContext } from "react-router"

export default function HostVanInfo(){
    const {name, type, description} = useOutletContext()

    return (
       <div className="description">
            <p><b>Name:</b> {name}</p>
            <p><b>Category:</b> {type}</p>
            <p><b>Description:</b> {description}</p>
            <p><b>Visibility: </b> Public</p>
        </div>  
    )
}