const axios = require("axios");

exports.analyzeDepression = async (text) => {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base",
      { inputs: text },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
        },
      }
    );

    const emotions = response.data[0];
    const sadness = emotions.find(e => e.label === "sadness");

    return sadness ? sadness.score : 0;
  } catch (err) {
    console.log("HF error:", err.message);
    return 0;
  }
};