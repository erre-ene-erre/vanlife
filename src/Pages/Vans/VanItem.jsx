import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router"

export default function VanItem(){
    const params = useParams()

    const location = useLocation()
    const backLink = location.state ? `..?${location.state.search}` : ".."

    //using new JS optional chaining
    const backText = location.state?.type || "all"

    const [van, setVan] = useState(null)

    useEffect(() => {
        fetch(`/api/vans/${params.id}`)
        .then(res => res.json())
        .then(data => {
            setVan(data.vans)
        })
    }, [params.id])
    
    return (
         <main className="van-detail-container">
            <Link
                to={backLink}
                relative="path"
                className="back-link"
            >&larr; <span>Back to {backText} vans</span></Link>
            {van ? (
                <div className="van-detail">
                    <img src={van.imageUrl} />

                    <div className={`badge ${van.type}`}>{van.type}</div>
                    <h2>{van.name}</h2>
                    <p className="van-price"><span>${van.price}</span>/day</p>
                    <p>{van.description}</p>
                    <button className="link-button">Rent this van</button>
                </div>
            ) : <h2>Loading...</h2>}
        </main>
    )
}