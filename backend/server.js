const express = require('express');
const cors = require('cors');
const medecinRoutes = require('./routes/medecinRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main entry point for medecins API
app.use('/api/medecins', medecinRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
