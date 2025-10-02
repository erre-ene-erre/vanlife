import { BsStarFill } from "react-icons/bs"

export default function Reviews(){
    const reviewsData = [
        {
            rating: 3,
            name: "Rodrigo",
            date: "October 7, 2024",
            text: "meh, nothing has changed in two years honestly",
            id: "3",
        },
        {
            rating: 5,
            name: "Elliot",
            date: "January 3, 2023",
            text: "The beach bum is such an awesome van! Such a comfortable trip. We had it for 2 weeks and there was not a single issue. Super clean when we picked it up and the host is very comfortable and understanding. Highly recommend!",
            id: "2",
        },
        {
            rating: 5,
            name: "Sandy",
            date: "December 12, 2022",
            text: "This is our third time using the Modest Explorer for our travels and we love it! No complaints, absolutely perfect!",
            id: "1",
        },
    ]

    const reviewsTotal = reviewsData.reduce((accumulator, review) =>{
        return accumulator + review.rating
    }, 0)
    const reviewsAvg = reviewsTotal / reviewsData.length
    return (
        <main className="host-reviews-container">
            <div className="top-text">
                <h2>Your reviews</h2>
                <p>
                    Last <span>30 days</span>
                </p>
            </div>
            <section className="host-dashboard-reviews">
                <h2>Review score</h2>
                <BsStarFill className="star" />
                <p> <span>{reviewsAvg.toFixed(1)}</span>/5 </p>
            </section>
            <h3>Reviews ({reviewsData.length})</h3>
            {reviewsData.map((review) => (
                <div key={review.id}>
                    <div className="review">
                        {[...Array(review.rating)].map((_, i) => (
                            <BsStarFill className="review-star" key={i} />
                        ))}
                        <div className="info">
                            <p className="name">{review.name}</p>
                            <p className="date">{review.date}</p>
                        </div>
                        <p>{review.text}</p>
                    </div>
                    <hr />
                </div>
            ))}
        </main>
    )
}