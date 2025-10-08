const express = require('express'); 
const mongoose = require('mongoose'); // ✅ Use correct spelling
const Allmodel = require("./model/all"); // ✅ This should point to your model file

const app = express();
const port = 3000;

// ✅ Middleware to parse JSON body in POST requests
app.use(express.json());

mongoose.connect("mongodb+srv://hussein:1231234@myfirestnodesjs.dcmdfvr.mongodb.net/?retryWrites=true&w=majority&appName=MyFirestnodesjs")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

// ✅ POST request to save data
app.post('/all', async (req, res) => {
    const name = req.body.name; // You can replace this with req.body.name to get data from request
    const age = req.body.age;   // Same for age
  try {
    const all = new Allmodel({
      name: name,  // You can replace this with req.body.name to get data from request
      age: age           // Same for age
    });
    await all.save();
    res.send('Saved successfully!');
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// ✅ GET request by ID
app.get("/all/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const all = await Allmodel.findById(id);
    if (!all) return res.status(404).send("Not found");
    res.json(all);
  } catch (error) {
    res.status(500).send(error.message);
  }
});


app.get("/all/:id", async (req, res) => {
  try {
    const name = req.params.id;
    const all = await Allmodel.findById(name);
    if (!all) return res.status(404).send("Not found");
    res.json(all);
  } catch (error) {
    res.status(500).send(error.message);
  }
});



// ✅ GET all entries
app.get('/all', async (req, res) => {
  try {
    const data = await Allmodel.find();
    res.json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
app.delete(("/all/:id"), async (req, res) => {
  try {
    const id = req.params.id;
    const deleted =await Allmodel.findByIdAndDelete(id);
    if (!deleted) return res.status(404).send("Not found");
    res.send("Deleted successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});
app.put(("/all/:id"), async (req, res) => {
  try {
    const id = req.params.id;
    const updatedData = req.body; // Get updated data from request body
    const updated = await Allmodel.findByIdAndUpdate(id, updatedData, { new: true });
    if (!updated) return res.status(404).send("Not found");
    res.json(updated);
  } catch (error) {
    res.status(500).send(error.message);
  }
  
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
