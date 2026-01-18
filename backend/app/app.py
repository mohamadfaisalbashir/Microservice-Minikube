from flask import Flask, request, jsonify
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import psycopg2
import os
from prometheus_flask_exporter import PrometheusMetrics

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'supersecretkey')
jwt = JWTManager(app)
CORS(app)

metrics = PrometheusMetrics(app)

def get_db_connection():
    return psycopg2.connect(
        host=os.environ.get('DB_HOST', 'database-service'),
        database=os.environ.get('DB_NAME', 'auth_db'),
        user=os.environ.get('DB_USER', 'admin'),
        password=os.environ.get('DB_PASSWORD', 'admin')
    )

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"}), 200

@app.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    
    conn = get_db_connection()
    cur = conn.cursor()
    
    try:
        cur.execute("SELECT email FROM users WHERE email = %s", (email,))
        if cur.fetchone():
            return jsonify({"msg": "User already exists"}), 400
        
        hashed_password = generate_password_hash(password)
        cur.execute("INSERT INTO users (email, password_hash) VALUES (%s, %s)", 
                   (email, hashed_password))
        conn.commit()
        return jsonify({"msg": "User registered successfully"}), 201
    except Exception as e:
        return jsonify({"msg": "Database error"}), 500
    finally:
        cur.close()
        conn.close()

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    
    conn = get_db_connection()
    cur = conn.cursor()
    
    try:
        cur.execute("SELECT email, password_hash FROM users WHERE email = %s", (email,))
        user = cur.fetchone()
        
        if not user or not check_password_hash(user[1], password):
            return jsonify({"msg": "Invalid email or password"}), 401
        
        access_token = create_access_token(identity=email)
        return jsonify(access_token=access_token), 200
    except Exception as e:
        return jsonify({"msg": "Database error"}), 500
    finally:
        cur.close()
        conn.close()

@app.route('/protected', methods=['GET'])
@jwt_required()
def protected():
    current_user = get_jwt_identity()
    return jsonify(logged_in_as=current_user), 200

@app.route('/forgot-password', methods=['POST'])
def forgot_password():
    data = request.get_json()
    email = data.get('email')
    return jsonify({"msg": "Password reset link sent to email"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)