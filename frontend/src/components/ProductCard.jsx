import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export default function ProductCard({ product, addToCart }) {
  return (
    <Card sx={{ 
      width: 300, 
      border: "1px solid #E2E8F0", 
      display: "flex", 
      flexDirection: "column", 
      padding: "10px",
      height: 400,
      borderRadius: "10px"
    }}>
      <CardMedia
        component="img"
        sx={{ height: 140, objectFit: "cover" }}
        image={product.image}
        alt={product.name}
      />
      <CardContent sx={{ display: "flex", flexDirection: "column", flexGrow: 1, alignItems: "center" }}>
        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
          <Typography variant="h6">{product.name}</Typography>
          <Typography variant="body2">{product.description}</Typography>
          <Typography variant="h6" sx={{ color: "red", fontWeight: "bold" }}>
            R$ {product.price.toFixed(2)}
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          sx={{ backgroundColor: "red", mt: 2, width: "100%"}} 
          onClick={() => addToCart(product)}
        >
          Comprar
        </Button>
      </CardContent>
    </Card>
  );
}