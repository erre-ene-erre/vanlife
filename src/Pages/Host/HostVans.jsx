import { useEffect, useState } from "react"
import { Link } from "react-router"

export default function HostVans(){

    const [vans, setVans] = useState([])

    useEffect(() => {
        fetch("/api/host/vans")
        .then(res => res.json())
        .then(data => setVans(data.vans))
    }, [])

    const allHostVans = vans.map(van => {
        return (
            <article className="van-item" key={van.id}>
                <Link to ={`/host/vans/${van.id}`}>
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
            {vans.length > 0 ?
            allHostVans : <h2>Loading...</h2> 
        }
        </main>
    )
}