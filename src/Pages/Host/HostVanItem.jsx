import { useEffect, useState } from "react"
import { useParams, Link, Outlet, NavLink } from "react-router"
import { getApiContent, getItem } from "../../apis"

export default function HostVanItem(){
    const {id} = useParams()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const [van, setVan] = useState(null)

    useEffect(() => {
        async function getVan(){
            setLoading(true)
            try{
                // const data = await getApiContent("/api/host/vans", id)
                const data = await getItem(id)
                setVan(data)
            } catch (err) {
                setError(err)
            } finally { setLoading(false) }
        }
        getVan()
    }, id)

    if (loading) {
        return <h1>Loading...</h1>
    }
    
    if (error) {
        return <h1>There was an error: {error.message}</h1>
    }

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
                        <NavLink to="." end className={({isActive}) => isActive ? "active" : null}>Details</NavLink>
                        <NavLink to="pricing" className={({isActive}) => isActive ? "active" : null}>Pricing</NavLink>
                        <NavLink to ="photos" className={({isActive}) => isActive ? "active" : null}>Photos</NavLink>
                    </nav>
                    < Outlet context={van} />                  
                </article>
            ) : <h2>Loading...</h2>}
        </main>
    )
}