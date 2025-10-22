import {useState, useEffect} from "react";


export function useColorChanger(value: string) {
    const [color, setColor] = useState("black");

    useEffect(() => {
        if (value === "Output" || value == "Undefined") {
            setColor("black");
        } else if (Number(value) < 0) {
            setColor("red");
        } else {
            setColor("black");
        }
    }, [value]);

    return color;
}