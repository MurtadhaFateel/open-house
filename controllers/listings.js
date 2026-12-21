const Listing = require('../models/listing')

// controller functions go here
const index = async (req, res) => {
    const allListings = await Listing.find()
    console.log(allListings)
    res.render('listings/index.ejs', { listings: allListings })
}

const showNewForm = (req, res) => {
    res.render('listings/new.ejs')
}

const create = async (req, res) => {
    if (req.body.image === '') {
        delete req.body.image
    }

    const createdListing = await Listing.create(req.body)
    console.log(createdListing)
    res.redirect('/listings')
}

module.exports = { 
    index,
    showNewForm,
    create,
 }

