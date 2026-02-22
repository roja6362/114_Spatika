from flask import Flask, request, jsonify
import numpy as np
import librosa
import tensorflow as tf

app = Flask(__name__)

# Load pre-trained model (we will create simple one)
model = tf.keras.models.load_model("scream_model.h5")

@app.route("/analyze", methods=["POST"])
def analyze():

    file = request.files["audio"]
    file.save("temp.wav")

    # Load audio
    y, sr = librosa.load("temp.wav", duration=3)

    # Convert to spectrogram
    mel = librosa.feature.melspectrogram(y=y, sr=sr)
    mel_db = librosa.power_to_db(mel, ref=np.max)

    mel_db = mel_db.reshape(1, mel_db.shape[0], mel_db.shape[1], 1)

    prediction = model.predict(mel_db)

    distress_prob = float(prediction[0][0])

    return jsonify({
        "distress_probability": distress_prob,
        "distress": distress_prob > 0.7
    })
@app.route("/")
def home():
    return "AI Service Running Successfully 🚀"
if __name__ == "__main__":
    app.run(port=8000)