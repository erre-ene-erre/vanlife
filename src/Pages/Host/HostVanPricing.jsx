import { useOutletContext } from "react-router"

export default function HostVanPricing(){
    const {price} = useOutletContext()

    return (
       <div className="description price">
            <p><b>${price.toFixed(2)}</b>/day</p>
        </div>  
    )
}