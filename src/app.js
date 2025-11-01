import express from "express";
import session from "express-session";
import passport from "passport";
import cookieParser from 'cookie-parser';
import cors from 'cors';
import bodyParser from "body-parser";
import './auth/google.js'; // ⬅️ Make sure to import your strategy here
import {OAuth2Client} from "google-auth-library";
import { googleLogin } from "./contollers/registeruser.js";
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const app = express();

app.use(cors({
  origin: ['https://frontend-three-pi-10.vercel.app', 'http://localhost:3000'],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(bodyParser.json());
app.use(express.static('public'));

// ⬇️ Must be BEFORE passport.session()
app.use(session({
  secret: 'aasdssas',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // true in production with https
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// app.post('/auth/google', async (req, res) => {
//   const { token } = req.body;
//   try {
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID
//     });

//     const payload = ticket.getPayload();
//     const { name, email, picture } = payload;

//     // You can store the user in DB here

//     res.status(200).json({
//       message: 'Login successful',
//       name,
//       email,
//       picture
//     });


//   } catch (error) {
//     console.error("Error verifying token:", error);
//     res.status(401).json({ message: 'Invalid token' });
//   }
// });
app.post('/auth/google',googleLogin);
// // Google Auth Routes
// app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }), (req, res) => {
//   console.log('Google Auth initiated');
//   res.send('Google Auth initiated');
//   console.log('Google Auth initiated');
// });

// app.get('/auth/google/callback',
//   passport.authenticate('google', {
//     failureRedirect: '/login',
//     successRedirect: 'http://localhost:3000' // Or your deployed frontend
//   })
// );

// app.get('/auth/google/user', (req, res) => {
//   if (req.user) {
//     res.json({ user: req.user });
//   } else {
//     res.status(401).json({ error: "Not logged in" });
//   }
// });

// Import your routes
import userrouter from './routes/userRoute.js';
import videorouter from './routes/videoRoute.js';
import commentrouter from "./routes/commentRoute.js";
import subscriberouter from './routes/subscription.js';

app.use('/user', userrouter);
app.use('/video', videorouter);
app.use('/comment', commentrouter);
app.use('/sub', subscriberouter);

app.get('/', async (req, res) => {
  res.status(200).json({ message: "server is running" });
});

export { app };
