import { useEffect, useState } from "react"
import { getApiContent } from "../../apis"
import { Link } from "react-router"

import { BsStarFill } from "react-icons/bs"

export default function Dashboard(){
    const [vans, setVans] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function getVans(){
            setLoading(true)
            try { 
                const data = await getApiContent("/api/host/vans")
                setVans(data.vans)
            }
            catch(err){ setError(err)}
            finally { setLoading(false)}
        }
        getVans()
    }, [])

    function renderVanElements(vans){
        const HostVanEls = vans.map((van) => {
            return(
                <article className="van-item" key ={van.id}>
                    <img src={van.imageUrl} alt={`Photo of ${van.name}`} />
                    <div className="description">
                        <h3>{van.name}</h3>
                        <p>${van.price}/day</p>
                    </div>
                    <Link className="view-item" to={`vans/${van.id}`}>View</Link>
                </article>
            )
        })

        return (
            <div className="host-vans-list">
                <section>{HostVanEls}</section>
            </div>
        )
    }

    // if (loading) { return <h1>Loading...</h1>}

    if (error) {return <h1>Error: {error.message}</h1>}

    return(
        <main className="dashboard-container">
            <section className="host-dashboard-earnings">
                <div className="info">
                    <h1>Welcome!</h1>
                    <p>Income last <span>30 days</span></p>
                    <h2>$2,757</h2>
                </div>
                <Link to="income">Details</Link>
            </section>
            <section className="host-dashboard-reviews">
                <h2>Review score</h2>

                <BsStarFill className="star" />

                <p>
                    <span>4.3</span>/5
                </p>
                <Link to="reviews">Details</Link>
            </section>
            <section className="host-dashboard-vans">
                <div className="top">
                    <h2>Your listed vans</h2>
                    <Link to="vans">View all</Link>
                </div>
                {
                    loading && !vans
                    ? <h1>Loading...</h1>
                    : (
                        <>
                            {renderVanElements(vans)}
                        </>
                    )
                }
                {/*<React.Suspense fallback={<h3>Loading...</h3>}>
                    <Await resolve={loaderData.vans}>{renderVanElements}</Await>
                </React.Suspense>*/}
            </section>
        </main>
    )
}