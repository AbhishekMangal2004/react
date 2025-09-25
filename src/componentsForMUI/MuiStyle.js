import { Button } from '@mui/material'
import React from 'react'

const MuiStyle = () => {
  return (
    <>
    <div>MuiStyle</div>
<Button variant="text" style={{
  backgroundColor: "red",
  "background-color" : "green"
}}>Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
  </>
  )
}

export default MuiStyle