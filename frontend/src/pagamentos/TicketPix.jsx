import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { postCriarPix } from '../api/service';
import { useState } from 'react';

export default function TicketPix({customer, cart}) {
  
  const [loading, setLoading] = useState(false)

  const body = {
    customer,
    items: cart.map(item => ({
      id: item.id,
      quantity: item.quantity
    }))
  }
  

  const handlePost = async ()=>{

    try{
      const response = await postCriarPix(body)
      const url = response.data.point_of_interaction.transaction_data.ticket_url;

      window.location.href = url;
    }catch(error){
      console.log(error)
    } finally {
      setLoading(false)
    }
    setLoading(true)
  }
  return (
    <>
      <Card sx={{ width: 345, height: 320}}>
        <CardMedia
          sx={{ height: 140 }}
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5UHyGfRywQXXtZ3tcpZ5zPFqmP-W6BJCfvg&s"
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Big Tasty
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography>
        </CardContent>
        <CardActions>
          <Button onClick={handlePost} variant='contained' size="small">
            {loading ? "Gerando PIX..." : "Pagar com Pix"}
          </Button>
        </CardActions>

      </Card>
    </>
  );
}
