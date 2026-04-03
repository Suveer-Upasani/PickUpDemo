from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import json
import uuid
import time
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)

DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')
UPLOAD_DIR = os.path.join(DATA_DIR, 'uploads')
BUSINESSES_FILE = os.path.join(DATA_DIR, 'businesses.json')

# Ensure directories exist
os.makedirs(UPLOAD_DIR, exist_ok=True)
if not os.path.exists(BUSINESSES_FILE):
    with open(BUSINESSES_FILE, 'w') as f:
        json.dump({}, f)

def load_data():
    with open(BUSINESSES_FILE, 'r') as f:
        return json.load(f)

def save_data(data):
    with open(BUSINESSES_FILE, 'w') as f:
        json.dump(data, f, indent=4)

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    business_id = str(uuid.uuid4())
    all_data = load_data()
    all_data[business_id] = {
        'registration': data,
        'model': {},
        'requirements': {}
    }
    save_data(all_data)
    return jsonify({'id': business_id}), 201

@app.route('/api/select_model', methods=['POST'])
def select_model():
    business_id = request.form.get('business_id')
    model_type = request.form.get('type')
    pretrained_option = request.form.get('pretrained_option')
    parts_required = request.form.getlist('parts_required[]')
    
    all_data = load_data()
    if business_id not in all_data:
        return jsonify({'error': 'Business not found'}), 404
    
    uploaded_files = []
    if 'images[]' in request.files:
        files = request.files.getlist('images[]')
        for file in files:
            if file.filename:
                filename = secure_filename(f"{business_id}_{uuid.uuid4().hex}_{file.filename}")
                file.save(os.path.join(UPLOAD_DIR, filename))
                uploaded_files.append(filename)
    
    all_data[business_id]['model'] = {
        'type': model_type,
        'pretrained_option': pretrained_option,
        'parts_required': parts_required,
        'uploaded_images': uploaded_files
    }
    save_data(all_data)
    return jsonify({'status': 'success'}), 200

@app.route('/api/requirements', methods=['POST'])
def requirements():
    data = request.json
    business_id = data.get('business_id')
    all_data = load_data()
    if business_id not in all_data:
        return jsonify({'error': 'Business not found'}), 404
    
    all_data[business_id]['requirements'] = data
    save_data(all_data)
    return jsonify({'status': 'success'}), 200

@app.route('/api/summary/<business_id>', methods=['GET'])
def summary(business_id):
    all_data = load_data()
    if business_id not in all_data:
        return jsonify({'error': 'Business not found'}), 404
    return jsonify(all_data[business_id]), 200

@app.route('/api/mock_train', methods=['POST'])
def mock_train():
    # Simulate training delay
    time.sleep(3)
    return jsonify({'status': 'training_complete'}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5010)

