import {type ChangeEvent, useState} from "react";
import {useNavigate} from "react-router-dom";

export default function Login(){
    const [pwd, setPwd] = useState("");
    const [user, setUser] = useState("");
    const navigate = useNavigate();

    function handlePasswordChange(e: ChangeEvent<HTMLInputElement>) {
        setPwd(e.target.value);

        if (pwd === "admin") {
            navigate("/profile/admin");
        }
    }
    function handleUserChange(e: ChangeEvent<HTMLInputElement>) {
        setUser(e.target.value);
    }

    function checkPassword() {
        if (user !== "" && pwd === "password") {
            navigate(`/profile/${user}`);
        }
        console.error("Invalid credentials");
    }

    return (
        <>
            <h1>Login</h1>
            <label htmlFor='name'>Username</label>
            <input type='text' id='name' onChange={handleUserChange} value={user} />
            <label htmlFor='password'>Password</label>
            <input type="password" id='password' value={pwd} onChange={handlePasswordChange} />
            <p>Password length: {pwd.length}</p>
            <button onClick={checkPassword}>Login</button>
        </>
    )
}