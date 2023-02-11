import { useState } from "react";

export default function TextBox(props: {
    onChange: (newText: string) => void
}) {

    let horisontalPadding = 15;
    let verticalPadding = 5;
    const [opacity, setOpacity] = useState(0.5);


    return <>
        <textarea
            style={{
                outlineColor: "#16A085",
                outlineWidth: 1.5,
                outlineStyle: "solid",
                borderRadius: 5,
                width: "100%",
                paddingLeft: horisontalPadding,
                paddingRight: horisontalPadding,
                paddingTop: verticalPadding,
                paddingBottom: verticalPadding,
                opacity: opacity,
                transitionProperty: "opacity, background-color, color, outline-color",
                transitionDuration: "350ms",
               // ...props.style
            }}
            onChange={(e: any) => {
                props.onChange(e.target.textContent)
            }}
            onMouseEnter={() => {
                setOpacity(1)
            }}
            onMouseLeave={() => {
                setOpacity(0.5)
            }}
            value="hej"
        >
        </textarea>
    </>
}