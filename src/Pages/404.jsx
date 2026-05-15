import { Link } from "react-router"

export default function ErrorPage(){
    return(
        <main className="error-container">
            <h1>Sorry, the page you were looking for does not exist.</h1>
            <Link to='/'>Back to Home</Link>
        </main>
    )
}