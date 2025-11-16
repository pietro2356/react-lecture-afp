import {useParams} from "react-router";
import type {Params} from "react-router";
import {useNavigate} from "react-router-dom";

type IProfileParams = Params<string>;


export default function Profile(){
    // Il nome del parametro deve corrispondere a quello definito nella route
    const {name} = useParams<IProfileParams>();
    const navigate = useNavigate();

    function decretatePowerLevel(name: string | undefined): number | string {
        if (!name) return 0;
        switch (name.toLowerCase()) {
            case 'root':
                return "From grate power comes great responsibility";
            case 'admin':
                return 9999;
            case 'goku':
                return 9001;
            case 'vegeta':
                return 8500;
            case 'frieza':
                return 7000;
            default:
                return 1000;
        }
    }

    return (
        <>
            <h1>Profile page of: {name || 'idk bruh!'}</h1>
            <p>Power Level: {decretatePowerLevel(name)}</p>
            <button onClick={() => navigate('/login')}>Back to Login</button>
        </>
    )
}