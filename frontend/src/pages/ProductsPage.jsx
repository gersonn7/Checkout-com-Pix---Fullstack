import { Box } from "@mui/material";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";

const Products = ( {Category, addToCart} )=>{
  
  const filteredProducts = Category === "all"
    ? products
    : products.filter(product => product.category === Category)
  return(
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 3,
        justifyContent: "center",
        padding: 4,
        marginTop: "70px"
      }}
    >
      {filteredProducts.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </Box>
  )
}

export default Products;