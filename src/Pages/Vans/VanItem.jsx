import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router"
import { getApiContent, getItem } from "../../apis"

export default function VanItem(){
    const { id } = useParams()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const location = useLocation()
    const backLink = location.state ? `..?${location.state.search}` : ".."
    //using new JS optional chaining
    const backText = location.state?.type || "all"

    const [van, setVan] = useState(null)

    useEffect(() => {
        async function loadVan() {
            setLoading(true)
            try{
                // const data = await getApiContent("/api/vans", id)
                const data = await getItem(id)
                setVan(data)
            } catch(err){
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        loadVan()
    }, [id])

    if (loading) {
        return <h1>Loading...</h1>
    }
    
    if (error) {
        return <h1>There was an error: {error.message}</h1>
    }
    
    return (
         <main className="van-detail-container">
            <Link
                to={backLink}
                relative="path"
                className="back-link"
            >&larr; <span>Back to {backText} vans</span></Link>
            {van && (
                <div className="van-detail">
                    <img src={van.imageUrl} />

                    <div className={`badge ${van.type}`}>{van.type}</div>
                    <h2>{van.name}</h2>
                    <p className="van-price"><span>${van.price}</span>/day</p>
                    <p>{van.description}</p>
                    <button className="link-button">Rent this van</button>
                </div>
            ) }
        </main>
    )
}