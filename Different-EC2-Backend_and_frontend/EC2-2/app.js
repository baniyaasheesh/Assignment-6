const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = 3000;

// Replace with your Flask backend EC2 public IP and port
const FLASK_API = 'http://<FLASK_BACKEND_PUBLIC_IP>:8080';

app.use(cors());

app.get('/', (req, res) => {
    res.send(`
        <h1>Express Frontend</h1>
        <button onclick="fetchData()">Get Data from Flask Backend</button>
        <div id="result"></div>
        <script>
            function fetchData() {
                fetch('/api/data')
                    .then(res => res.json())
                    .then(data => {
                        document.getElementById('result').innerText = data.message;
                    });
            }
        </script>
    `);
});

app.get('/api/data', async (req, res) => {
    try {
        const response = await axios.get(FLASK_API + '/api/data');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Could not reach Flask backend' });
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Express frontend running on port ${port}`);
});
