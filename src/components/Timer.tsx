import {useEffect, useState} from "react";

export default function Timer() {
    const [secondi, setSecondi] = useState(0);

    useEffect(() => {
       const timer = setInterval(() => {
           setSecondi((s: number) => s + 1)
       }, 1000);

       return () => clearInterval(timer);
    }, [secondi]);

    return (
        <p>Timer: {secondi}</p>
    )
}