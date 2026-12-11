const express = require("express");
const path = require("path");
const fs = require("fs")
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

const File = "appointments.json"

function loadData() {
    if (!fs.existsSync(File)) return [];
    return JSON.parse(fs.readFileSync(File));

}
function saveData(data) {
    fs.writeFileSync(File, JSON.stringify(data, null, 2));
}
app.post("/api/booking", (req, res) => {
    const { name, service, date, time } = req.body;
    const bookings = loadData();

    const newBooking = {
        name,
        service,
        date,
        time
    };
    bookings.push(newBooking);
    saveData(bookings);
    res.json({success: true, message: "Booking successful"});
});
    app.get("/api/bookings", (req, res) => {
    const bookings = loadData();
    res.json(bookings);
});
app.post
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});