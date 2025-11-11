const db = require('../config/db'); // <-- Koneksi DB baru kita
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        // 1. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // 2. Simpan ke DB (Perintah SQL)
        // [name, email, hashedPassword] secara aman dipetakan ke [?, ?, ?]
        const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
        
        await db.execute(sql, [name, email, hashedPassword]);

        console.log('User berhasil dibuat nih!');
        res.status(201).json({ message: 'User berhasil dibuat nih!' });

    } catch (error) {
        console.error(error);
        console.log('Email sudah ada yang pakai!!!');
        // error.code 'ER_DUP_ENTRY' adalah kode error MySQL untuk email duplikat
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'Email sudah ada yang pakai!!!' });
        }
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // 1. Cari user berdasarkan email
        const sql = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await db.execute(sql, [email]);
        
        // Cek jika user tidak ditemukan
        if (rows.length === 0) {
            console.log('Email tidak ditemukan!!!');
            return res.status(401).json({ message: 'Kredensial tidak valid' });
        }
        
        const user = rows[0]; // User ditemukan

        // 2. Bandingkan password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log('Password tidak valid!!!');
            return res.status(401).json({ message: 'Kredensial tidak valid' });
        }

        // 3. Buat Token JWT (1 JAM)
        const token = jwt.sign(
            { id: user.id, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: '1h' } // Token valid 1 JAM
        );
        
        // 4. Kirim data (tanpa password)
        const { password: _, ...userData } = user; 
        res.json({
            access_token: token,
            token_type: 'bearer',
            user: userData
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getMe = async (req, res) => {
    // req.user didapat dari authMiddleware (isinya: { id, name })
    try {
        // Kita hanya perlu mengambil data utuh dari DB
        const sql = 'SELECT id, name, email FROM users WHERE id = ?';
        const [rows] = await db.execute(sql, [req.user.id]);
        
        if (rows.length === 0) {
            console.log('User tidak ditemukan!!!');
            return res.status(404).json({ message: 'User tidak ditemukan' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
