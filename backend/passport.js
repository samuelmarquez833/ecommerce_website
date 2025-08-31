const LocalStrategy = require("passport-local").Strategy;
const authService = require("./services/authService");

module.exports = (passport) => {
  passport.use(new LocalStrategy(
    { usernameField: "alias", passwordField: "password" }, // mapea campos
    async (alias, password, done) => {
      try {
        const user = await authService.login(alias, password);
        return done(null, user); // éxito
      } catch (err) {
        return done(null, false, { message: err.message }); // error
      }
    }
  ));

  
  passport.serializeUser((user, done) => {
    done(null, user.userId); // guarda el id en sesión
  });

  passport.deserializeUser(async (id, done) => {
    try {
      const user = await authService.findById(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};
