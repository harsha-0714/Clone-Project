const Listing = require('../models/listing');
const axios = require('axios');
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings});
};

module.exports.newListing =  (req, res) => {
    res.render("listings/new.ejs"); 
};

module.exports.showListing =  async (req, res) => {
    const {id} = req.params;
    const listing = await Listing.findById(req.params.id)
    .populate({path: 'reviews', populate: {path: 'author'}})
    .populate('owner');

    if(!listing){
        req.flash("error","Cannot find that listing!");
        res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
};

module.exports.createListing = async (req, res, next) => {
    const location = req.body.listing.location;
    const response = await axios.get(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`,
        { headers: { 'User-Agent': 'MajProj/1.0' } }
    );

    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.image = {url, filename};
    newListing.owner = req.user._id;

    if (response.data.length > 0) {
        newListing.geometry = {
            type: 'Point',
            coordinates: [parseFloat(response.data[0].lon), parseFloat(response.data[0].lat)]
        };
    } else {
        newListing.geometry = {
            type: 'Point',
            coordinates: [0, 0]
        };
    }

    await newListing.save();
    req.flash("success", "Successfully made a new listing!");
    res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
    const {id} = req.params;
    const listing = await Listing.findById(id);
        if(!listing){
        req.flash("error","Cannot find that listing!");
        res.redirect("/li stings");
    }
    let originalUrl = listing.image.url;
    originalUrl = originalUrl.replace("/upload","/upload/h_300,w_250");
    res.render("listings/edit.ejs",{listing, originalUrl});
};

module.exports.updateListing = async (req, res) => {
    const {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true });
    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
    await listing.save();
    }
    req.flash("success","Successfully updated listing");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteListing = async (req, res) => {
  
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted successfully!");
    res.redirect('/listings');

};