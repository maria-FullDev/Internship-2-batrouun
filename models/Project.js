const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    status: { 
        type: String, 
        enum: ['Planned', 'In Progress', 'Completed'], 
        default: 'Planned' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);