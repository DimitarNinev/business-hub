import mongoose from 'mongoose';

const ListingSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ''
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    city: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: ['BUSINESS', 'FRANCHISE', 'PROPERTY'],
        required: true
    },

    transaction: {
        type: String,
        enum: ['SALE', 'RENT'],
        required: true
    },

    group: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    verified: {
        type: Boolean,
        default: false
    },

    confidential: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

export default mongoose.model('Listing', ListingSchema);