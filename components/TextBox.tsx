import { CSSProperties, useMemo, useState } from "react";
import styles from "./TextBox.module.scss";

export default function TextBox(props: {
    className?: string,
    style?: CSSProperties,
    onChange?: (newText: string) => void,
    value: string,
    placeholder?: string,
    label: string
}) {
    const [isMouseOver, setIsMouseOver] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const opacity = useMemo(() => isFocused || isMouseOver ? 1 : 0.5, [isFocused, isMouseOver]);

    return <>
        <div>
            {props.label}
        </div>
        <textarea
            className={props.className ? props.className : styles["text-field"]}
            style={{
                opacity: opacity,
                ...props.style
            }}
            onChange={(e: any) => {
                props.onChange && props.onChange(e.target.value)
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onMouseEnter={() => setIsMouseOver(true)}
            onMouseLeave={() => setIsMouseOver(false)}
            placeholder={props.placeholder}
            value={props.value}
        />
    </>
}