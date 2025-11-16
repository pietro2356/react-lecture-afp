import {type FormEvent, useState} from "react";
import {useNavigate} from "react-router-dom";


export default function LoginForm(){
    const navigate = useNavigate();
    const [name, setName] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (name.trim()){
            navigate(`/profile/${name}`);
        }
    }

    return (
        <form id='login-form' onSubmit={handleSubmit}>
            <h1>Login</h1>
            <label htmlFor='name'>Username</label>
            <input type='text' id='name' onChange={(e) => setName(e.target.value)} value={name} />

            <button type="submit">Login</button>
        </form>
    )
}