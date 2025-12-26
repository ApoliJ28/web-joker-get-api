import express from 'express';
import bodyParser from 'body-parser';
import axios from 'axios';

const app = express();
const port = 3000

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

const urlApi = 'https://v2.jokeapi.dev/joke/Any?lang=es'; 

app.get('/', (req, res) => {
    res.render('index.ejs');
});

app.post('/', async (req, res) => {
  try {
    const result = await axios.get(urlApi);
    let chiste = '';
    if (result.data.type === 'single') {
        chiste = result.data.joke;
    } else {
        chiste = `${result.data.setup} ${result.data.delivery}`;
    }
    res.render('index.ejs', { chiste: chiste, nombre: req.body.nombre });
    } catch (error) {
    console.error(error);
    res.render('index.ejs', { error: `${error.message}` });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});