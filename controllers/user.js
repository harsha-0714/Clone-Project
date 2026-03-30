const User = require('../models/user');

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup");
};

module.exports.renderLoginForm = (req, res) => {
    res.render("listings/login");
};

module.exports.login = (req, res) => {
    req.flash("success", "Welcome back!");
    res.redirect(res.locals.redirectUrl || "/listings");
};

module.exports.signup = async (req, res) => {
    try{
        let {username, email, password} = req.body;
        const newUser = new User({ email,username});
        const registeredUser = await User.register(newUser,password);
        req.login(registeredUser, (err) => {
            if(err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect(res.locals.redirectUrl || '/listings');
        });
}catch(e){
    req.flash("error", e.message);
    res.redirect("/signup");
}
};

module.exports.logout =  (req, res) => {
    req.logout(function(err) {
        if(err) {
            return next(err);
        }
        req.flash("success", "You have been logged out!");
        res.redirect(res.locals.redirectUrl || '/listings');
    });
};

module.exports.logout =  (req, res,next) => {
    req.logout(function(err) {
        if (err) { return next(err); }  
        req.flash("success", "Logged out successfully!");
        res.redirect("/listings");
    });
};