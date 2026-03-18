import { Box, Container, Typography, Stack, IconButton } from "@mui/material";
import { Facebook, Instagram, WhatsApp } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "red",
        color: "white",
        mt: 6,
        py: 2,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="body2">
            © {new Date().getFullYear()} Gerson Fernandes
          </Typography>

          <Stack direction="row" spacing={2}>
            <IconButton
              sx={{
                backgroundColor: "white",
                color: "red",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              <Facebook />
            </IconButton>

            <IconButton
              sx={{
                backgroundColor: "white",
                color: "red",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              <Instagram />
            </IconButton>

            <IconButton
              sx={{
                backgroundColor: "white",
                color: "red",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              <WhatsApp />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}