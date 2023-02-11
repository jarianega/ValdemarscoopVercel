import { CSSProperties, MouseEventHandler, useState } from "react";

export default function Button(props: {
    children: string,
    onClick: () => void,
    style?: CSSProperties
}) {
    let horisontalPadding = 15;
    let verticalPadding = 5;
    const [color, setColor] = useState("#FDFEFE");
    const [fontColor, setFontColor] = useState("#16A085");
    const [opacity, setOpacity] = useState(0.5);

    return <>
        <div
            style={{
                outlineColor: "#16A085",
                outlineWidth: 1.5,
                outlineStyle: "solid",
                borderRadius: 5,
                width: "fit-content",
                paddingLeft: horisontalPadding,
                paddingRight: horisontalPadding,
                paddingTop: verticalPadding,
                paddingBottom: verticalPadding,
                cursor: "pointer",
                backgroundColor: color,
                color: fontColor,
                opacity: opacity,
                transitionProperty: "opacity, background-color, color, outline-color",
                transitionDuration: "350ms",
                ...props.style
            }}
            onClick={() => {
                props.onClick();
            }}
            onMouseEnter={() => {
                setColor("#16A085")
                setFontColor("#FDFEFE")
                setOpacity(1)
            }}
            onMouseLeave={() => {
                setColor("#FDFEFE")
                setFontColor("#16A085")
                setOpacity(0.5)
            }}
        >
            {props.children}
        </div>
    </>
}