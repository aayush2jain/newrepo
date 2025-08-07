import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, done) {
      // Here you'd usually find or create a user in your database
      return done(null, profile); // You can attach `profile`
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user); // store entire user in session (can be optimized)
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

export default passport;
