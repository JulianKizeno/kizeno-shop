const express = require("express")
const router = express.Router()
const passport = require("passport")

const User = require("../models/user.model")
const bcrypt = require("bcrypt")

// Never return password hashes to the browser.
const publicUser = user => ({
    _id: user._id, username: user.username, email: user.email, role: user.role
})



router.post('/signup', async (req, res, next) => {
    const { username, password } = req.body;
    if (typeof username !== 'string' || typeof password !== 'string' || !username || !password) {
        return res.status(400).json({ message: 'Provide username and password' });
    }
    if (password.length < 8) {
        return res.status(400).json({ message: 'Please make your password at least 8 characters long for security purposes.' });
    }
    try {
        const foundUser = await User.findOne({ username });
        if (foundUser) return res.status(400).json({ message: 'Username already exists. Choose another one.' });
        const hashPass = bcrypt.hashSync(password, bcrypt.genSaltSync(10));
        const aNewUser = await User.create({ username, password: hashPass });
        req.login(aNewUser, err => {
            if (err) return next(err);
            res.status(200).json(publicUser(aNewUser));
        });
    } catch (error) {
        next(error);
    }
});

router.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, theUser, failureDetails) => {
        if (err) {
            res.status(500).json({ message: 'Something went wrong authenticating user' });
            return;
        }

        if (!theUser) {
            // "failureDetails" contains the error messages
            // from our logic in "LocalStrategy" { message: '...' }.
            res.status(401).json(failureDetails);
            return;
        }

        // save user in session
        req.login(theUser, (err) => {
            if (err) {
                res.status(500).json({ message: 'Session save went bad.' });
                return;
            }

            // We are now logged in (that's why we can also send req.user)
            res.status(200).json(publicUser(theUser));
        });
    })(req, res, next);
});



router.post('/logout', (req, res, next) => {
    // req.logout() is defined by passport
    req.logout(err => {
        if (err) return next(err);
        res.status(200).json({ message: 'Log out success!' });
    });
});


router.get('/loggedin', (req, res, next) => {
    // req.isAuthenticated() is defined by passport
    if (req.isAuthenticated()) {
        res.status(200).json(publicUser(req.user));
        return;
    }
    res.status(403).json({ message: 'Unauthorized' });
});

module.exports = router