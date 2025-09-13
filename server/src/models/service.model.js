import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
        title:{
            type: String,
            required: true
        },
        description:{
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        duration: {
            type: String,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        category: {
            type: String,
            required: true
        },
        subcategory: {
            type: String,
            required: true
        },
        image: {
            type: String,
            required: true
        },
        status: {
            type: String,
            required: true,
            default: 'active'
        },
        availability: {
            from: {
                type: String,
                required: true
            },
            to: {
                type: String,
                required: true
            }
        },
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ServiceProvider',
            required: true,
        },
        appointments: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Appointment'
            }
        ],
        feedbacks: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Feedback'
            }
        ],
        createdAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

serviceSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});


export const Service = mongoose.model('Service', serviceSchema);