const uploadFoodImage = async (req, res) => {
    try {
        // Check Uploaded File
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a food image'
            });
        }

        // Get Uploaded Image Path
        const img = `/uploads/${req.file.filename}`;

        res.status(201).json({
            success: true,
            message: 'Food Image Uploaded Successfully',
            img
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    uploadFoodImage
};
