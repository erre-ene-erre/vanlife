import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getApiContent, getCollection } from "../../apis"

export default function HostVans(){
    const [vans, setVans] = useState([])

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
            async function loadVans(){
                setLoading(true)
                try {
                    // const data = await getApiContent("/api/host/vans")
                    const data = await getCollection("123")
                    setVans(data)
                } catch(err) {setError(err)}
                finally {setLoading(false)}
            }
            loadVans()
        }, [])

    if (loading) { return <h1 aria-live="polite">Loading...</h1>}
    if (error) { return <h1 aria-live="assertive">There was an error: {error.message}</h1>}

    const allHostVans = vans.map(van => {
        return (
            <article className="van-item" key={van.id}>
                <Link to ={van.id}>
                <img src={van.imageUrl} alt="" />
                <div className='description'>
                    <h3>{van.name}</h3>
                    <p>{`$${van.price}/day`}</p>
                </div>
                </Link>
            </article>
        )
    })

    return (
        <main className="host-vans-container">
            <h1>Your Listed Vans</h1>
            { allHostVans }
        </main>
    )
}