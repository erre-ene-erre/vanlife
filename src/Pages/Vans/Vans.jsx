import { useEffect, useState } from "react"
import { Link } from "react-router"

export default function Vans(){
    const [vans, setVans] = useState([])

    useEffect(() => {
        fetch('api/vans')
        .then(res => res.json())
        .then(data => {
            setVans(data.vans)
        })
    }, [])

    const allVans = vans.map(van => {
        return (
                <article className="van-item" key={van.id}>
                <span></span>← <Link to={`/vans/${van.id}`}>
                <img src={van.imageUrl} alt="Image of a Van" />
                <div className="content">
                    <div className="basic-info">
                        <h3>{van.name}</h3>
                        <div className={`badge ${van.type}`}>{van.type}</div>
                    </div>
                    <div className="price">{`$${van.price}`}<br /><small>/day</small></div>
                </div>
                </Link>
            </article>            
        )
    })
    return (
        <main>
            <h1>Explore our van Options</h1>
            <div className="van-container">
                {allVans}
            </div>
        </main>
    )
}