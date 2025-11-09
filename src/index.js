require('dotenv').config();
const express = require('express');
const http = require('http');
const socketio = require('socket.io');
require('./db/mongoose');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

const port = process.env.PORT || 3000;
const userRouter = require('./routes/user');
const hotelRouter = require('./routes/hotel');
const valetCompanyRouter = require('./routes/valetCompany');
const driverRouter = require('./routes/driver');
const parkingSpotRouter = require('./routes/parkingSpot')(io);
const valetRequestRouter = require('./routes/valetRequest');

app.use(express.static('public'));
app.use(express.json());

// Pass io object to all routes
app.use((req, res, next) => {
    req.io = io;
    next();
});

app.use(userRouter);
app.use(hotelRouter);
app.use(valetCompanyRouter);
app.use(driverRouter);
app.use(parkingSpotRouter);
app.use('/valet-requests', valetRequestRouter);

app.get('/', (req, res) => {
  res.send('Welcome to the Valet Parking System API');
});

io.on('connection', (socket) => {
  console.log('New WebSocket connection');
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});