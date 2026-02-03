const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();

// --- 1. Middleware Setup ---
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Handles large Base64 strings for Guest Selfies

// Ensure 'uploads' directory exists for Module 4.2 high-speed delivery
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}
app.use('/uploads', express.static(uploadsDir));

// --- 2. MySQL Database Connection (Module 4.2) ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', 
    password: '@gayatri#796&', // Your verified password
    database: 'live_gallery_db'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected to MySQL Database.');
});

// --- 3. Storage Setup (Module 4.1 Wireless Transfer Bridge) ---
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        // Prefixed with 'cam-' to distinguish professional captures
        cb(null, 'cam-' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// --- 4. API Endpoints ---

// A. Upload from Professional Camera / File Picker
app.post('/upload', upload.single('photo'), (req, res) => {
    if (!req.file) return res.status(400).send('No photo uploaded.');
    
    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    const sql = "INSERT INTO photos (url, type) VALUES (?, 'photo')";
    
    db.query(sql, [imageUrl], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Sync Successful", url: imageUrl, id: result.insertId });
    });
});

// B. Upload Guest Selfie (Base64) from Guest Portal
app.post('/api/upload-selfie', (req, res) => {
    const { image } = req.body; 
    if (!image) return res.status(400).send('No image data.');

    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const filename = `selfie-${Date.now()}.jpg`;
    const filepath = path.join(uploadsDir, filename);

    fs.writeFile(filepath, base64Data, 'base64', (err) => {
        if (err) return res.status(500).send(err);

        const imageUrl = `http://localhost:5000/uploads/${filename}`;
        const sql = "INSERT INTO photos (url, type) VALUES (?, 'selfie')";
        
        db.query(sql, [imageUrl], (dbErr, result) => {
            if (dbErr) return res.status(500).json(dbErr);
            res.json({ message: "Selfie Saved", url: imageUrl });
        });
    });
});

// C. Live Gallery Feed Fetching (Module 4.4)
app.get('/photos', (req, res) => {
    // Sort by ID DESC to ensure new captures appear first
    db.query("SELECT * FROM photos ORDER BY id DESC", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// D. Delete Media (Module 4.5 Storage & Permission Management)
app.delete('/photos/:id', (req, res) => {
    const { id } = req.params;
    
    // Fetch URL first to delete physical file from disk
    db.query("SELECT url FROM photos WHERE id = ?", [id], (err, results) => {
        if (err || results.length === 0) return res.status(404).send("Photo not found");

        const filename = results[0].url.split('/').pop();
        const filePath = path.join(uploadsDir, filename);

        db.query("DELETE FROM photos WHERE id = ?", [id], (dbErr) => {
            if (dbErr) return res.status(500).send(dbErr);

            // Physically remove file to save storage space
            if (fs.existsSync(filePath)) {
                fs.unlink(filePath, (fsErr) => {
                    if (fsErr) console.log("File system error:", fsErr);
                    res.json({ message: "Deleted from database and disk" });
                });
            } else {
                res.json({ message: "Deleted from database" });
            }
        });
    });
});

// --- 5. Start Server ---
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`
    🚀 LIVE GALLERY BACKEND RUNNING
    -------------------------------
    Main URL: http://localhost:${PORT}
    DB Status: Connected to live_gallery_db
    Storage: Active at /uploads/
    -------------------------------
    `);
});