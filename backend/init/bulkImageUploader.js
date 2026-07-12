import multer from 'multer';
import express from 'express';
const app = express();

const port = 3000;
app.listen(port, () => console.log('app is runnig.'));
// Image Storage Engine
const storage = multer.diskStorage({
    destination: "../uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}.${file.originalname.split(".").pop()}`);
    }
})
const upload = multer({ storage: storage });

app.post("/upload", upload.array("images", 32), (req, res) => {

    const uploadedImages = req.files.map(file => ({
        originalName: file.originalname,
        uploadedName: file.filename
    }));
    res.json({ images: uploadedImages });
});