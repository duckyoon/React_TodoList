import { useContext } from "react";
import { AuthContext, useAuth } from "./security/AuthContext";

const ErrorComponent: FC = () => {

    const authContext = useAuth();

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