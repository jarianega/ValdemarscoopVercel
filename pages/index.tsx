import { TextField, Container, FormControl, InputLabel, MenuItem, Select, Button } from "@mui/material";
import { Box } from "@mui/system";
import { ChangeEvent, useState } from "react";
import { ShoppingListFactory, SourceType } from "../business-logic/shopping-list-source/shopping-list-factory";
import { ValdemarsroShoppingListFactory } from "../business-logic/shopping-list-source/valdemarsro-shopping-list-factory";
import styles from "./index.module.scss";

export default function ValdemarsCoopPage() {
  const [sourceType, setSourceType] = useState<SourceType>("Valdemarsro");
  const [destinationType, setDestinationType] = useState<DestinationType>("CoopTest");
  const [destinationText, setDestinationText] = useState("");

  function onSourceTextChanged(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>){
    let factory: ShoppingListFactory;
    if(sourceType === "Valdemarsro"){
        factory = new ValdemarsroShoppingListFactory();
    } else {
      throw new Error();
    }

    const shoppingList = factory.createShoppingListWithItemsFromText(e.target.value);

    let shoppingListStringArray = shoppingList.getItems().map(item => item.toString());

    setDestinationText(shoppingListStringArray.join("\n"));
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

        <TextField
          label="Source text"
          multiline
          fullWidth
          placeholder={`Enter source text from ${sourceType}`}
          margin="normal"
          className={styles["text-field"]}
          InputProps={{
            classes: {
              root: styles["input-root"],
              input: styles.input
            }
          }}
          style={{
            marginBottom: 0
          }}
          onChange={onSourceTextChanged}
        />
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

        <TextField
          label="Shopping list"
          multiline
          fullWidth
          margin="normal"
          inputProps={{
            readOnly: true
          }}
          className={styles["text-field"]}
          InputProps={{
            classes: {
              root: styles["input-root"],
              input: styles.input
            }
          }}
          value={destinationText}
        />

        <Button
          variant="outlined"
          style={{
            alignSelf: "flex-end"
          }}>
          Syncronize
        </Button>

      </Box>

    </Container>
  </>
}

type DestinationType = "Coop" | "CoopTest"