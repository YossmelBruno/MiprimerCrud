export default function handler(req, res) {
  if (req.method === 'GET') {
    // Manejar solicitud GET
    res.status(200).json({ message: 'GET request received' });
    } else if (req.method === 'POST') {
    // Manejar solicitud POST
    res.status(200).json({ message: 'POST request received' });
  }
    else {
    res.status(405).json({ message: 'Method Not Allowed' });
    }
}
