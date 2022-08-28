import { TextField, Container} from "@mui/material";

export default function ValdemarsCoopPage(){

  return <>
  <Container
  style={{
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}>

    <TextField
      id="outlined-multiline-static"
      label="Multiline"
      multiline
      fullWidth
      rows={20}
      defaultValue="Default Value"
    />

<TextField
      id="outlined-multiline-static"
      label="Multiline"
      multiline
      fullWidth
      rows={20}
      defaultValue="Default Value"
    />

</Container>
    

  </>
}