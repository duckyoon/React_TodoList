import { useContext } from "react";
import { AuthContext } from "./security/AuthContext";

const ErrorComponent: FC = () => {

    const authContext = useContext(AuthContext);

    console.log(authContext?.number);

    return (
        <div className="Error">
            <div className='container'>
                <h2>We are working really hard!</h2>
                <div>Apologies for the 404 Erorrs.</div>
            </div>
        </div>
    )
}

export default ErrorComponent;  