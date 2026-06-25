import { Box, Divider, Skeleton } from "@mui/material";

function CardSkeleton() {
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
      {/* Header */}
      <Skeleton
        variant="rectangular"
        width="100%"
        height="40%"
        sx={{ borderRadius: "16px 16px 0 0" }}
      />

      <Box
        sx={{
          position: "absolute",
          top: "25%",
          left: "50%",
          transform: "translateX(-50%)",
          background: "white",
          width: "110px",
          height: "110px",
          borderRadius: "50%",
          p: "5px",
        }}
      >
        <Skeleton variant="circular" width={100} height={100} />
      </Box>

      <Box sx={{ pt: "80px", px: 3 }}>
        <Skeleton variant="text" width="70%" height={35} sx={{ mx: "auto" }} />

        <Skeleton variant="text" width="30%" height={25} sx={{ mx: "auto" }} />
      </Box>

      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          width: "100%",
        }}
      >
        <Divider
          sx={{
            width: "90%",
            mx: "auto",
            mb: 2,
          }}
        />

        <Skeleton variant="text" width="20%" height={20} sx={{ mx: "auto" }} />

        <Skeleton variant="text" width="70%" height={25} sx={{ mx: "auto" }} />
      </Box>
    </Box>
  );
}

export default CardSkeleton;
