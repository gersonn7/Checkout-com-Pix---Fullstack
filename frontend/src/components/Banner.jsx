import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Box, Typography } from "@mui/material";

import "swiper/css";

const banners = [
  {
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    title: "Burger Artesanal",
  },
  {
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330",
    title: "Promoção de Hoje",
  },
  {
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086",
    title: "Combo Especial",
  },
];

export default function BannerCarousel() {
  return (
    <Swiper modules={[Autoplay]} autoplay={{ delay: 4000 }} loop>
      {banners.map((item, i) => (
        <SwiperSlide key={i}>
          <Box
            sx={{
              height: 520,
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              position: "relative",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
              }}
            />

            <Typography
              variant="h3"
              sx={{
                position: "relative",
                fontWeight: "bold",
              }}
            >
              {item.title}
            </Typography>
          </Box>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}