import { Link } from "react-router"

export default function ErrorPage(){
    return(
        <main className="error-container">
            <h1>Sorry, the page you were looking for was not found.</h1>
            <Link to='/'>Back to Home</Link>
        </main>
    )
}