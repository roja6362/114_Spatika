from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

users = []

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()

    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    # Check if already exists
    for user in users:
        if user['email'] == email:
            return jsonify({"message": "Email already registered!"}), 400

    users.append({
        "name": name,
        "email": email,
        "password": password
    })

    return jsonify({"message": "Registered successfully!"}), 200


@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get('email')
    password = data.get('password')

    for user in users:
        if user['email'] == email and user['password'] == password:
            return jsonify({"message": "Login successful!"}), 200

    return jsonify({"message": "Invalid email or password"}), 401


if __name__ == '__main__':
    app.run(debug=True)