import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { handleError, handleSuccess } from "../utils/handleSuccessError";
const Home = () => {

    const [loggedInUser, setLoggedInUser] = useState("");
    const [products, setProducts] = useState([]);
    useEffect(() => {
        setLoggedInUser(localStorage.getItem("loggedInUser"))
    }, [])

    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");
        handleSuccess("Logged out successfully");
        setTimeout(() => {
            navigate('/login')
        }, 1000)
    }

    const fetchProducts = async () => {
        try {
            const url = "http://localhost:8080/products";
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Authorization": localStorage.getItem("token")
                }
            })
            const result = await response.json();
            console.log(result)
            setProducts(result);
            console.log(products)
        } catch (err) {
            handleError(err);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, [])

    return (
        <>
            <h1>
                {loggedInUser} Welcome to the Home Page
            </h1>
            <div>
                {products.length > 0 ?
                    (
                        products.map((product, index) => (
                            <ul>
                                <li key={index}><span>{product.name} : {product.price}</span></li>
                            </ul>
                        ))
                    ) :
                    "No Products Found"
                }
            </div>
            <button onClick={handleLogout}>Logout</button>
            <ToastContainer />
        </>
    )
}

export default Home