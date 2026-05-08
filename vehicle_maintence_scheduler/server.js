const express = require('express');
const app = express();
app.use(express.json());
const depotRoutes = require('./src/routes/depotRoutes');
app.use('/api', depotRoutes);

app.get('/', (req, res) => {
    res.send('Vehicle Maintenance Scheduler Running');
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});