import { TextField, Container, FormControl, InputLabel, MenuItem, Select, Button } from "@mui/material";
import { Box } from "@mui/system";
import { useState } from "react";
import styles from "./index.module.scss";

export default function ValdemarsCoopPage() {
  const [source, setSource] = useState<SourceType>("Valdemarscoop");
  const [destination, setDestination] = useState<DestinationType>("CoopTest");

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
        style={{
          maxWidth: 400,
          minHeight: 500,
          alignItems: "stretch"
        }}>
        <FormControl
          margin="normal"
        >
          <InputLabel>Source</InputLabel>
          <Select
            value={source}
            label="Source"
            onChange={(e) => setSource(e.target.value as SourceType)}
          >
            <MenuItem value={"Valdemarscoop"}>Valdemarscoop</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Source text"
          multiline
          fullWidth
          rows={20}
          placeholder={`Enter source text from ${source}`}
          className={styles["my-textfield"]}
          margin="normal"
        />
      </Box>

      <Box
        padding={2}
        flex={1}
        style={{
          maxWidth: 400,
          minHeight: 500,
          alignItems: "stretch"
        }}>
        <FormControl
          margin="normal"
        >
          <InputLabel>Destination</InputLabel>
          <Select
            value={destination}
            label="Destination"
            onChange={(e) => setDestination(e.target.value as DestinationType)}
          >
            <MenuItem value={"CoopTest"}>Coop test</MenuItem>
            <MenuItem value={"Coop"}>Coop</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Shopping list"
          multiline
          fullWidth
          rows={18.4}
          className={styles["my-textfield"]}
          margin="normal"
          inputProps={{
            readOnly: true
          }}
        />

        <Button
          variant="outlined"
          className={styles["my-button"]}>
          Syncronize
        </Button>

      </Box>

    </Container>
  </>
}

type SourceType = "Valdemarscoop"

type DestinationType = "Coop" | "CoopTest"