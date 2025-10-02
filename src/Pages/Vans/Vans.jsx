import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router"
import { getApiContent, getCollection } from "../../apis"

export default function Vans(){
    const [ searchParams, setSearchParams] = useSearchParams()
    const typeFilter = searchParams.get("type")

    const [vans, setVans] = useState([])

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // useEffect(() => {
    //     fetch('api/vans')
    //     .then(res => res.json())
    //     .then(data => {
    //         setVans(data.vans)
    //     })
    // }, [])
    //normal api fetch above, below it is with error handling and async info

    useEffect(() => {
        async function loadVans(){
            setLoading(true)
            try {
                // const data = await getApiContent("/api/vans")
                const data = await getCollection()
                setVans(data)
            } catch(err) {setError(err)}
            finally {setLoading(false)}
        }
        loadVans()
    }, [])

    //This function is so that no other query is deleted, only the slected one
    function handleFilterChange(key, value) {
        setSearchParams(prevParams => {
            if (value === null) {
                prevParams.delete(key)
            } else {
                prevParams.set(key, value)
            }
            return prevParams
        })
    }

    const displayedVans = typeFilter ?
            vans.filter(van => van.type === typeFilter) :
            vans

    const allVans = displayedVans.map(van => {
        return (
                <article className="van-item" key={van.id}>
                <Link to={van.id} state={{search: searchParams.toString(), type: typeFilter}} >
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

if (loading) { return <h1 aria-live="polite">Loading...</h1>}
if (error) { return <h1 aria-live="assertive">There was an error: {error.message}</h1>}

    
    return (
        <main>
            <h1>Explore our van Options</h1>
            <div className="filter-menu">
                <button className={`${typeFilter === 'simple' && "selected"} badge simple`}
                // onClick={() => {setSearchParams({type:"simple"})}}>
                onClick={() => handleFilterChange("type", "simple")}>
                    Simple
                </button>
                <button className={`${typeFilter === 'rugged' && "selected"} badge rugged`} 
                onClick={() => handleFilterChange("type", "rugged")}>
                    Rugged
                </button>
                <button className={`${typeFilter === 'luxury' && "selected"} badge luxury`} 
                onClick={() => handleFilterChange("type", "luxury")}>
                    Luxury
                </button>
                { typeFilter ?
                    <button className="badge clear" 
                        onClick={() => handleFilterChange("type", null)}>
                        Clear filters
                    </button>
                : null}
            </div>
            <div className="van-container">
                {allVans}
            </div>
        </main>
    )
}