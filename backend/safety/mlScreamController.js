const axios = require("axios");
const FormData = require("form-data");

exports.analyzeScream = async (req, res) => {

    try {

        const audioFile = req.file;

        const form = new FormData();
        form.append("audio", audioFile.buffer, "audio.wav");

        const response = await axios.post(
            "http://localhost:8000/analyze",
            form,
            { headers: form.getHeaders() }
        );

        res.json(response.data);

    } catch (err) {
        console.error("ML Error:", err.message);
        res.status(500).json({ message: "ML analysis failed" });
    }
};