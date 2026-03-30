const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const wrapAsync = require('../utils/wrapAsync'); 
const ExpressError = require('../utils/ExpressError');
const { listingSchema } = require('../schema');
const Listing = require('../models/listing');
const { isLoggedIn, isOwner,validateListing } = require('../middleware');
const listingController = require('../controllers/listing');
const { route } = require('./user');
const multer  = require('multer');
const { storage } = require('../cloudConfig');
const upload = multer({ storage: storage });


router.route('/')
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn, validateListing,upload.single('listing[image][url]'), wrapAsync(listingController.createListing));
    
router.get('/new',isLoggedIn,listingController.newListing);


router.route('/:id')
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn,isOwner,
        upload.single('listing[image][url]'),
    validateListing,
    wrapAsync( listingController.updateListing))
    .delete(isLoggedIn, wrapAsync(listingController.deleteListing));






//Edit Route
router.get('/:id/edit',isLoggedIn, wrapAsync(listingController.editListing));
 



module.exports = router;
