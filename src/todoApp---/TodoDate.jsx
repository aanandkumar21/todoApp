import { useEffect, useState } from "react"

export const TodoDate = () => {

    const [dateTime, setDataTime] = useState("");

    // console.log("hey"); //memory leak ka dar rahta hai   


    // const currDate = new  Date();
    // const dateFormate = currDate.toLocaleDateString();
    // const timeFormate = currDate.toLocaleTimeString();

    // ----

    // setInterval(() => {
    //     const currDate = new  Date();
    // const dateFormate = currDate.toLocaleDateString();
    // const timeFormate = currDate.toLocaleTimeString();
    // setDataTime(`${dateFormate} - ${timeFormate}`)        
    // }, 1000);


    //memory leak ko bachane ke liye clear interval use karte hai.

    useEffect(() => {
        const interval = setInterval(() => {
            const currDate = new Date();
            const dateFormate = currDate.toLocaleDateString();
            const timeFormate = currDate.toLocaleTimeString();
            setDataTime(`${dateFormate} - ${timeFormate}`);
        }, 1000);
        return () => clearInterval(interval);
    }, [])

    return <h2>{dateTime}</h2>
}

