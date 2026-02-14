from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import os
from werkzeug.utils import secure_filename
from datetime import datetime
import base64

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5MB max file size

# Create uploads folder if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Database configuration
DB_CONFIG = {
    'host': 'localhost',
    'port': 3307,
    'user': 'root',
    'password': '',  # CHANGE THIS if you have a MySQL password
    'database': 'lost_found_db'
}

def get_db_connection():
    """Create and return a database connection"""
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        return conn
    except mysql.connector.Error as err:
        print(f"Database connection error: {err}")
        return None

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def calculate_match_score(lost_item, found_item):
    """Calculate match score between lost and found items"""
    score = 0
    
    # Item type match (40 points)
    if lost_item['item_type'].lower() == found_item['item_type'].lower():
        score += 40
    
    # Color match (30 points)
    if lost_item['color'].lower() == found_item['color'].lower():
        score += 30
    
    # Location proximity (20 points)
    if lost_item['location'].lower() in found_item['location'].lower() or \
       found_item['location'].lower() in lost_item['location'].lower():
        score += 20
    
    # Date proximity (10 points) - within 7 days
    try:
        date_lost = datetime.strptime(str(lost_item['date_lost']), '%Y-%m-%d')
        date_found = datetime.strptime(str(found_item['date_found']), '%Y-%m-%d')
        date_diff = abs((date_lost - date_found).days)
        if date_diff <= 7:
            score += 10
    except:
        pass
    
    return score


# ==================== API ENDPOINTS ====================

# Test endpoint
@app.route('/', methods=['GET'])
def home():
    return jsonify({'message': 'Lost & Found API is running!', 'status': 'success'})


# Report Lost Item
@app.route('/api/report/lost', methods=['POST'])
def report_lost_item():
    """Report a lost item and find matches"""
    try:
        # Get form data
        item_type = request.form.get('itemType')
        color = request.form.get('color')
        location = request.form.get('location')
        date_lost = request.form.get('dateLost')
        description = request.form.get('description')
        image = request.files.get('image')
        
        # Validate required fields
        if not all([item_type, color, location, date_lost, description, image]):
            return jsonify({'error': 'All fields are required'}), 400
        
        # Validate and save image
        if not allowed_file(image.filename):
            return jsonify({'error': 'Invalid file type. Only PNG, JPG, JPEG allowed'}), 400
        
        filename = secure_filename(f"lost_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{image.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        image.save(filepath)
        
        # Insert into database
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        insert_query = """
            INSERT INTO lost_items (item_type, color, location, date_lost, description, image_path)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        cursor.execute(insert_query, (item_type, color, location, date_lost, description, filename))
        conn.commit()
        
        # Get the inserted item's ID
        lost_item_id = cursor.lastrowid
        
        # Find matches in found_items
        cursor.execute("SELECT * FROM found_items WHERE status = 'pending'")
        found_items = cursor.fetchall()
        
        # Get column names
        column_names = [desc[0] for desc in cursor.description]
        
        # Calculate matches
        matches = []
        for found_item_tuple in found_items:
            found_item = dict(zip(column_names, found_item_tuple))
            
            lost_item = {
                'item_type': item_type,
                'color': color,
                'location': location,
                'date_lost': date_lost
            }
            
            match_score = calculate_match_score(lost_item, found_item)
            
            # Only include matches with score >= 40
            if match_score >= 40:
                # Read and encode image
                image_path = os.path.join(app.config['UPLOAD_FOLDER'], found_item['image_path'])
                if os.path.exists(image_path):
                    with open(image_path, 'rb') as img_file:
                        image_base64 = base64.b64encode(img_file.read()).decode('utf-8')
                else:
                    image_base64 = None
                
                matches.append({
                    'id': found_item['id'],
                    'item_type': found_item['item_type'],
                    'color': found_item['color'],
                    'location': found_item['location'],
                    'date_found': str(found_item['date_found']),
                    'description': found_item['description'],
                    'match_score': match_score,
                    'image': image_base64
                })
        
        # Sort matches by score (highest first)
        matches.sort(key=lambda x: x['match_score'], reverse=True)
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'report_id': lost_item_id,
            'message': 'Lost item reported successfully',
            'matches': matches
        }), 200
        
    except Exception as e:
        print(f"Error in report_lost_item: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/report/found', methods=['POST'])
def report_found_item():
    """Report a found item and find matches"""
    try:
        # Get form data
        item_type = request.form.get('itemType')
        color = request.form.get('color')
        location = request.form.get('location')
        date_found = request.form.get('dateFound')
        description = request.form.get('description')
        image = request.files.get('image')
        
        # Validate required fields
        if not all([item_type, color, location, date_found, description, image]):
            return jsonify({'error': 'All fields are required'}), 400
        
        # Validate and save image
        if not allowed_file(image.filename):
            return jsonify({'error': 'Invalid file type. Only PNG, JPG, JPEG allowed'}), 400
        
        filename = secure_filename(f"found_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{image.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        image.save(filepath)
        
        # Insert into database
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        insert_query = """
            INSERT INTO found_items (item_type, color, location, date_found, description, image_path)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        cursor.execute(insert_query, (item_type, color, location, date_found, description, filename))
        conn.commit()
        
        found_item_id = cursor.lastrowid
        
        cursor.execute("SELECT * FROM lost_items WHERE status = 'pending'")
        lost_items = cursor.fetchall()
        column_names = [desc[0] for desc in cursor.description]
        
        matches = []
        for lost_item_tuple in lost_items:
            lost_item = dict(zip(column_names, lost_item_tuple))
            
            found_item = {
                'item_type': item_type,
                'color': color,
                'location': location,
                'date_found': date_found
            }
            
            match_score = calculate_match_score(lost_item, found_item)
            
            if match_score >= 40:
                image_path = os.path.join(app.config['UPLOAD_FOLDER'], lost_item['image_path'])
                if os.path.exists(image_path):
                    with open(image_path, 'rb') as img_file:
                        image_base64 = base64.b64encode(img_file.read()).decode('utf-8')
                else:
                    image_base64 = None
                
                matches.append({
                    'id': lost_item['id'],
                    'item_type': lost_item['item_type'],
                    'color': lost_item['color'],
                    'location': lost_item['location'],
                    'date_lost': str(lost_item['date_lost']),
                    'description': lost_item['description'],
                    'match_score': match_score,
                    'image': image_base64
                })
        
        matches.sort(key=lambda x: x['match_score'], reverse=True)
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'report_id': found_item_id,
            'message': 'Found item reported successfully',
            'matches': matches
        }), 200
        
    except Exception as e:
        print(f"Error in report_found_item: {str(e)}")
        return jsonify({'error': str(e)}), 500
# Initiate Connection
@app.route('/api/connection/initiate', methods=['POST'])
def initiate_connection():
    """Initiate a connection between users"""
    try:
        data = request.get_json()
        item_type = data.get('item_type')
        item_id = data.get('item_id')
        match_id = data.get('match_id')
        message = data.get('message')
        
        if not all([item_type, item_id, match_id, message]):
            return jsonify({'error': 'All fields are required'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        # Insert connection
        insert_query = """
            INSERT INTO connections (item_type, item_id, match_id, message)
            VALUES (%s, %s, %s, %s)
        """
        cursor.execute(insert_query, (item_type, item_id, match_id, message))
        conn.commit()
        
        connection_id = cursor.lastrowid
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'connection_id': connection_id,
            'message': 'Connection initiated successfully'
        }), 200
        
    except Exception as e:
        print(f"Error in initiate_connection: {str(e)}")
        return jsonify({'error': str(e)}), 500


# Mark Item as Returned
@app.route('/api/item/returned', methods=['POST'])
def mark_item_returned():
    """Mark an item as returned"""
    try:
        data = request.get_json()
        item_type = data.get('itemType')
        item_id = data.get('itemId')
        
        if not all([item_type, item_id]):
            return jsonify({'error': 'Item type and ID required'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        # Update status based on item type
        table_name = 'lost_items' if item_type == 'lost' else 'found_items'
        update_query = f"UPDATE {table_name} SET status = 'returned' WHERE id = %s"
        cursor.execute(update_query, (item_id,))
        conn.commit()
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'message': 'Item marked as returned'
        }), 200
        
    except Exception as e:
        print(f"Error in mark_item_returned: {str(e)}")
        return jsonify({'error': str(e)}), 500
# Get User Reports
@app.route('/api/reports/<report_type>', methods=['GET'])
def get_reports(report_type):
    """Get all reports of a specific type (lost or found)"""
    try:
        if report_type not in ['lost', 'found']:
            return jsonify({'error': 'Invalid report type'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Database connection failed'}), 500
        
        cursor = conn.cursor()
        
        # Select from appropriate table
        table_name = 'lost_items' if report_type == 'lost' else 'found_items'
        date_column = 'date_lost' if report_type == 'lost' else 'date_found'
        
        query = f"SELECT * FROM {table_name} ORDER BY created_at DESC"
        cursor.execute(query)
        reports = cursor.fetchall()
        
        # Get column names
        column_names = [desc[0] for desc in cursor.description]
        
        # Format results
        result = []
        for report_tuple in reports:
            report = dict(zip(column_names, report_tuple))
            
            # Read and encode image
            image_path = os.path.join(app.config['UPLOAD_FOLDER'], report['image_path'])
            if os.path.exists(image_path):
                with open(image_path, 'rb') as img_file:
                    image_base64 = base64.b64encode(img_file.read()).decode('utf-8')
            else:
                image_base64 = None
            
            # result.append({
            #     'id': report['id'],
            #     'item_type': report['item_type'],
            #     'color': report['color'],
            #     'location': report['location'],
            #     date_column: str(report[date_column]),
            #     'description': report['description'],
            #     'status': report['status'],
            #     'image': image_base64,
            #     'created_at': str(report['created_at'])
            # })
            report_data = {
                'id': report['id'],
                'item_type': report['item_type'],
                'color': report['color'],
                'location': report['location'],
                'description': report['description'],
                'status': report['status'],
                'image': image_base64,
                'created_at': str(report['created_at'])
            }

        # Add the correct date field
            if report_type == 'lost':
                report_data['date_lost'] = str(report['date_lost'])
            else:
                report_data['date_found'] = str(report['date_found'])

            result.append(report_data)
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'reports': result
        }), 200
        
    except Exception as e:
        print(f"Error in get_reports: {str(e)}")
        return jsonify({'error': str(e)}), 500
if __name__ == '__main__':
    app.run(debug=True, port=5000)