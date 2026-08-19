import express from 'express';
import Listing from '../models/Listing.js';

const router = express.Router();

router.get('/', async (req, res) => {

    try {

        const listings = await Listing
            .find()
            .sort({ createdAt: -1 });

        res.json(listings);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Грешка при зареждане на обявите.'
        });

    }

});

export default router;