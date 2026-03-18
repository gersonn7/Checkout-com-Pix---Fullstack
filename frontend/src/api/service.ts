import axios from "axios";

export async function postCriarPix(data: any) {
  return await axios.post('http://localhost:3000/criar-pix', data)
}