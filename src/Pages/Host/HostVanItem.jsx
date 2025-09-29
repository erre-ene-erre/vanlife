import { useEffect, useState } from "react"
import { useParams, Link } from "react-router"

export default function HostVanItem(){
    const params = useParams()
    const [van, setVan] = useState(null)

    useEffect(() => {
        fetch(`/api/host/vans/${params.id}`)
        .then(res => res.json())
        .then(data => setVan(data.vans[0]))
    }, [params.id])

    return (
        <main className="host-van-detail-container">
            <div className="back-nav">
            <span> ← </span><Link to=".." relative="path" className="back-link">Back to all Vans</Link>
            </div>
            {van ? (
                <article className="host-van-detail">
                    <div className="overview">
                        <img src={van.imageUrl} />
                        <div className="overview-details">
                            <div className={`badge ${van.type}`}>{van.type}</div>
                            <h2>{van.name}</h2>
                            <p className="van-price"><span>${van.price}</span>/day</p>
                        </div>
                    </div>
                    <nav>
                        <li>Details</li>
                        <li>Pricing</li>
                        <li>Photos</li>
                    </nav>
                    <div className="description">
                        <p><b>Name:</b> {van.name}</p>
                        <p><b>Category:</b> {van.type}</p>
                        <p><b>Description:</b> {van.description}</p>
                        <p><b>Visibility: </b> Public</p>
                    </div>                    
                </article>
            ) : <h2>Loading...</h2>}
        </main>
    )
}