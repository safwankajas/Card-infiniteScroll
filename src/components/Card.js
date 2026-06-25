import { Box, Divider, Typography } from "@mui/material";

function Card({ firstName, lastName, age, email, image }) {
  return (
    <Box
      sx={{
        width: "300px",
        height: "400px",
        borderRadius: "16px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        position: "relative",
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
          width: "100%",
          height: "40%",
          borderRadius: "16px 16px 0 0",
        }}
      ></Box>
      <Box
        sx={{
          position: "absolute",
          top: "25%",
          left: "30%",
          background: "white",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          padding: "5px",
        }}
      >
        <Box
          sx={{
            borderRadius: "50%",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        >
          <img
            src={image || "./128.png"}
            alt="Profile"
            style={{ width: "100%", height: "100%", borderRadius: "50%" }}
          />
        </Box>
      </Box>
      <Typography
        sx={{
          paddingTop: "70px",
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "20px",
        }}
      >{`${firstName} ${lastName}`}</Typography>
      <Typography
        sx={{ textAlign: "center", fontSize: "16px", color: "purple" }}
      >{`Age: ${age}`}</Typography>
      <Box sx={{ position: "absolute", bottom: "10%", width: "100%" }}>
        <Divider
          sx={{
            margin: "10px 0",
            width: "90%",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        />
        <Typography
          sx={{ textAlign: "center", fontSize: "14px", color: "gray" }}
        >
          EMAIL
        </Typography>
        <Typography
          sx={{ textAlign: "center", fontSize: "14px", color: "black" }}
        >
          {email}
        </Typography>
      </Box>
    </Box>
  );
}

export default Card;
