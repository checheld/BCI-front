import { Box, Button, Card, Typography } from "@mui/material";
import Link from "next/link";

export default function Custom404() {
  return (
    <Box
      component='section'
      display={"flex"}
      flexDirection={"column"}
      height='100vh'
      margin={"0 auto"}
      alignItems={"center"}
      justifyContent={"center"}
    >
      <Card>
        <Box
          component={"div"}
          minWidth={"40vh"}
          maxWidth={"55vh"}
          padding={"5rem"}
          borderRadius={"1rem"}
          sx={{ background: "#edf6e3" }}
        >
          <Box component={"div"} display={"flex"} justifyContent={"center"}>
            <Typography variant='h1' fontSize={250}>
              4
            </Typography>
            <Typography variant='h1' fontSize={250} color={"error"}>
              0
            </Typography>
            <Typography variant='h1' fontSize={250}>
              4
            </Typography>
          </Box>
          <Typography variant='h2' textAlign={"center"} gutterBottom>
            Page not found
          </Typography>
          <Typography variant='body1' fontSize={"large"} gutterBottom>
            Sorry, the page you’re looking for doesn’t exist. Click the button
            below to return to the homepage.
          </Typography>
          <Link href='/staff'>
            <Button variant='outlined' size='large' fullWidth>
              <Typography variant='subtitle1'>Go home</Typography>
            </Button>
          </Link>
        </Box>
      </Card>
    </Box>
  );
}
