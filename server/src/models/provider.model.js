import mongoose from "mongoose";

const serviceProvider = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            // required: true
        },
        services:[
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Service',
                // required: true
            }
        ],
        Appointments:[
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Appointment'
            }
        ]
    }
)

export default serviceProvider = mongoose.model('ServiceProvider', serviceProvider);