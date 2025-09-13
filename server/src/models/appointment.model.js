import mongoose from "mongoose";


const appointmentSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        service_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Service',
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        date:{
            type: Date,
            required: true
        },
        time: {
            type: String,
            required: true
        },
        status: {
            type: String,
            required: true,
            default: 'pending'
        },
        note: {
            type: String,
            required: true
        },
        payment: {
            mode: {
                type: String, 
                required: true}, // online or cash on delivery mode
            status: {
                type: String,
                required: true,
                default: 'pending'
            }
        }
    },
    {
        timestamps: true
    }
);

export const Appointment = mongoose.model('Appointment', appointmentSchema);