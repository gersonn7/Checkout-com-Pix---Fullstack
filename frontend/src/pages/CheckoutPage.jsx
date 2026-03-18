import * as React from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  CircularProgress
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import { useCart } from "../context/CartContext";
import { postCriarPix } from "../api/service";
import { useState } from "react";

const formatCPF = (value) => {
  return value
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
    .slice(0, 14);
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart } = useCart();
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = React.useState({
    name: "",
    email: "",
    cpf: ""
  });

  const [errors, setErrors] = React.useState({});

  const subtotal = (cart || []).reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const total = subtotal + 5;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: name === "cpf" ? formatCPF(value) : value
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!customer.name) newErrors.name = "Nome obrigatório";
    if (!customer.email) newErrors.email = "Email obrigatório";
    if (customer.cpf.replace(/\D/g, "").length !== 11)
      newErrors.cpf = "CPF inválido";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
  if (!validate()) return;
  const payload = {
    customer,
    items: cart.map(item => ({
      id: item.id,
      quantity: item.quantity
    }))
  };

  try {
    setLoading(true)
    const response = await postCriarPix(payload);

    const url =
      response.data.ticket_url;
    
    if(!url){
      alert("Erro ao gerar pagamento");
      setLoading(false);
      return
    }
    window.location.href = url;

  } catch (error) {
    console.log(error);
    alert("Erro ao processar pagamento")
    setLoading(false)
  }
};

  return (
    <Box
      sx={{
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2
      }}
    >
      <Grid
        container
        spacing={3}
        justifyContent="center"
        alignItems="center"
      >
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Resumo do Pedido
            </Typography>

            {(cart || []).map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 2
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.name}
                    sx={{
                      width: 50,
                      height: 50,
                      objectFit: "cover",
                      borderRadius: 1
                    }}
                  />

                  <Box>
                    <Typography fontSize="0.9rem">
                      {item.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {item.quantity}x
                    </Typography>
                  </Box>
                </Box>

                <Typography fontWeight="bold" marginLeft={10}>
                  R$ {item.price * item.quantity}
                </Typography>
              </Box>
            ))}

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between">
              <Typography>Subtotal</Typography>
              <Typography>R$ {subtotal}</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between">
              <Typography>Entrega</Typography>
              <Typography>R$ 5</Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between">
              <Typography fontWeight="bold">Total</Typography>
              <Typography fontWeight="bold" color="error">
                R$ {total}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Dados Pessoais
            </Typography>

            <TextField
              fullWidth
              label="Nome"
              name="name"
              value={customer.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              value={customer.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="CPF"
              name="cpf"
              value={customer.cpf}
              onChange={handleChange}
              error={!!errors.cpf}
              helperText={errors.cpf}
              sx={{ mb: 3 }}
            />

            <Button
              fullWidth
              disabled={loading}
              variant="contained"
              onClick={handleSubmit}
              sx={{ backgroundColor: "red", mb: 2 }}
            >
              {loading ? <CircularProgress size={24} /> : "Pagar com Pix"}
            </Button>

            <Button fullWidth onClick={() => navigate("/")}>
              Voltar
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}