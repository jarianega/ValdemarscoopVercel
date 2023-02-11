import { TextField, Container, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { Box } from "@mui/system";
import { ChangeEvent, useEffect, useState } from "react";
import { ShoppingList } from "../business-logic/shopping-list";
import { ShoppingListFactory, SourceType } from "../business-logic/shopping-list-source/shopping-list-factory";
import { ValdemarsroShoppingListFactory } from "../business-logic/shopping-list-source/valdemarsro-shopping-list-factory";
import Button from "../components/Button";
import TextBox from "../components/TextBox";
import styles from "./index.module.scss";

export default function ValdemarsCoopPage() {
  const [sourceType, setSourceType] = useState<SourceType>("Valdemarsro");
  const [sourceText, setSourceText] = useState("");
  const [destinationType, setDestinationType] = useState<DestinationType>("CoopTest");
  const [destinationText, setDestinationText] = useState("");
  const [shoppingList, setShoppingList] = useState<ShoppingList>();

  useEffect(() =>
    onSourceTextChanged(sourceText),
    [sourceText])

  function onSourceTextChanged(newText: string) {
    let factory: ShoppingListFactory;
    if (sourceType === "Valdemarsro") {
      factory = new ValdemarsroShoppingListFactory();
    } else {
      throw new Error();
    }

    const shoppingList = factory.createShoppingListWithItemsFromText(newText);
    setShoppingList(shoppingList);

    let shoppingListStringArray = shoppingList.getItems().map(item => item.toString());

    setDestinationText(shoppingListStringArray.join("\n"));
  }

  function onSyncronizeClicked() {
    if (!shoppingList) {
      return;
    }
    fetch("https://p9wf2m0x9l.execute-api.eu-west-1.amazonaws.com/default/synchronize-shopping-list", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "items": shoppingList.getItems(),
        "destinationType": destinationType
      })
    })
  }

  return <>
    <Container
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>

      <Box
        padding={2}
        flex={1}
        className={styles.box}>
        <FormControl
          margin="normal"
        >
          <InputLabel>Source</InputLabel>
          <Select
            value={sourceType}
            label="Source"
            onChange={(e) => setSourceType(e.target.value as SourceType)}
            className={styles.select}
          >
            <MenuItem value={"Valdemarsro"}>Valdemarsro</MenuItem>
          </Select>
        </FormControl>

        <TextBox
          onChange={setSourceText}
          value={sourceText}
          placeholder={`Enter source text from ${sourceType}`}
          label={"Source text"} />

      </Box>

      <Box
        padding={2}
        flex={1}
        className={styles.box}>
        <FormControl
          margin="normal"
        >
          <InputLabel>Destination</InputLabel>
          <Select
            value={destinationType}
            label="Destination"
            onChange={(e) => setDestinationType(e.target.value as DestinationType)}
            className={styles.select}
          >
            <MenuItem value={"CoopTest"}>Coop test</MenuItem>
            <MenuItem value={"Coop"}>Coop</MenuItem>
          </Select>
        </FormControl>

        <TextBox
          value={destinationText}
          label={"Shopping list"}
          style={{
            marginBottom: 10
          }} />

        <Button
          style={{
            alignSelf: "flex-end"
          }}
          onClick={onSyncronizeClicked}>
          Synkronisér
        </Button>

      </Box>

    </Container>
  </>
}

type DestinationType = "Coop" | "CoopTest"