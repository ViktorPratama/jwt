const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
        return res.status(401).json({ message: 'Akses ditolak, tidak ada token' });
    }

    try {
        const token = authHeader.split(' ')[1]; // Ambil token dari "Bearer <token>"
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Jika token KEDALUWARSA (1 jam), verify akan GAGAL
        // dan akan loncat ke block 'catch'

        req.user = decoded; // Simpan payload user di request
        next();
    } catch (err) {
        // Ini akan terpicu jika token expired atau tidak valid
        res.status(401).json({ message: 'Token tidak valid (atau kedaluwarsa)' });
    }
};