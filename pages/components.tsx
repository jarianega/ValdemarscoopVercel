import { useState } from "react";
import Button from "../components/Button";
import TextBox from "../components/TextBox";

export default function () {

    const [savedText, setSavedText] = useState("");

    return <>
        <div
            style={{
                margin: 30
            }}>
            <Button
            onClick={() => alert("du har klikket på knappen")}>
                Knap
            </Button>
        </div>

        <div>
            <TextBox
            onChange={setSavedText}></TextBox>
        </div>
    </>
}