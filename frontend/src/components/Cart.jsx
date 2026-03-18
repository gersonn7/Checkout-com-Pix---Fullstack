import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom'
import { createContext, useContext } from "react";


export const CartContext = createContext();
export default function Cart({ open, onClose, cart, increaseQuantity, decreaseQuantity, removeProduct }) {
  const TotalCarrinho = cart.reduce((accumulator, item)=> accumulator + item.price * item.quantity, 0)
  const navigate = useNavigate();
  const DrawerList = (
    <Box
      sx={{
        width: 450,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%"
      }}
      role="presentation"
      p={2}
    >
      
      <List>
        {cart.map((product) => (
          <ListItem
            key={product.id}
            disablePadding
            sx={{ display: 'flex', alignItems: 'center', mb: 2 }}
          >
            <ListItemIcon sx={{ minWidth: '80px' }}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "70px",
                  height: "70px",
                  objectFit: "cover",
                  borderRadius: "4px"
                }}
              />
            </ListItemIcon>

            <Box sx={{ flexGrow: 1, ml: 1 }}>
              <ListItemText
                primary={product.name}
                secondary={`R$ ${product.price}`}
              />

              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <IconButton size="small" onClick={() => decreaseQuantity(product.id)}>
                  <RemoveIcon />
                </IconButton>

                <Typography sx={{ mx: 1 }}>
                  {product.quantity}
                </Typography>

                <IconButton size="small" onClick={() => increaseQuantity(product.id)}>
                  <AddIcon />
                </IconButton>
              </Box>
            </Box>

            <IconButton
              edge="end"
              aria-label="delete"
              onClick={() => removeProduct(product.id)}
            >
              <DeleteIcon color="error" />
            </IconButton>
          </ListItem>
        ))}
      </List>

      <Box>
        <Divider sx={{ mb: 2 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2
          }}
        >
          <Typography variant="h6">
            Total
          </Typography>

          <Typography variant="h6" fontWeight="bold">
            R$ {TotalCarrinho}
          </Typography>
        </Box>

        <Button
          fullWidth
          variant="contained"
          disableElevation
          sx={{
            backgroundColor: "red",
            height: "45px",
            fontWeight: "bold"
          }}
          onClick={() => navigate("/checkout")}
        >
          Ir para o checkout
        </Button>
      </Box>

    </Box>
  );

  return (
    <Drawer open={open} onClose={onClose}>
      {cart.length === 0 ? (
        <Box
          sx={{
            width: 450,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2
          }}
        >
          <Typography variant="h6" color="text.secondary">
            Nenhum item no carrinho
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Adicione produtos para continuar
          </Typography>
        </Box>
      ) : (
        DrawerList
      )}
    </Drawer>
  );
}

export const useCart = () => {
  return useContext(CartContext);
};