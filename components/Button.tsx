import { CSSProperties, MouseEventHandler, useState } from "react";
import styles from "./Button.module.scss";

export default function Button(props: {
    children: string,
    onClick: () => void,
    style?: CSSProperties
}) {
    const [color, setColor] = useState("#FDFEFE");
    const [fontColor, setFontColor] = useState("#16A085");
    const [opacity, setOpacity] = useState(0.5);

    return <>
        <div
        className={styles.sync}
            style={{
                color: fontColor,
                opacity: opacity,
                backgroundColor: color,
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