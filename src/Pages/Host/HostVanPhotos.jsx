import { useOutletContext } from "react-router"
export default function HostVanPhotos(){
    const {imageUrl } = useOutletContext()

    return (
       <div className="description gallery">
            <figure>
                <img src={imageUrl} alt="photo of a van on the beach" />
            </figure>
        </div>  
    )
}