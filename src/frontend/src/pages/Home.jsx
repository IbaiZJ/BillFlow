import { useAuth } from "../context/AuthContext";

export const Home = () => {
    const { token } = useAuth();

    return (<>
        <p>{token ? "Logged in" : "Not logged in"}</p>
    </>)
}