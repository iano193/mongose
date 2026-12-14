// Import mongoose to communicate with MongoDB
const mongoose = require("mongoose");

// Import dotenv to read our .env file
require("dotenv").config();

// Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully!"))
  .catch((error) => console.log("Connection error:", error));

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

const Person = mongoose.model("Person", personSchema);

const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Ian",
    age: 24,
    favoriteFoods: ["pilau", "ugali"],
  });
  person.save((err, data) => (err ? done(err) : done(null, data)));
};

const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) =>
    err ? done(err) : done(null, data)
  );
};

const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) =>
    err ? done(err) : done(null, data)
  );
};

const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) =>
    err ? done(err) : done(null, data)
  );
};

const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) =>
    err ? done(err) : done(null, data)
  );
};

const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    person.favoriteFoods.push("hamburger");
    person.save((saveErr, updated) =>
      saveErr ? done(saveErr) : done(null, updated)
    );
  });
};

const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, data) => (err ? done(err) : done(null, data))
  );
};

const removeById = (personId, done) => {
  Person.findByIdAndDelete(personId, (err, data) =>
    err ? done(err) : done(null, data)
  );
};

const removeManyPeople = (done) => {
  Person.deleteMany({ name: "Mary" }, (err, data) =>
    err ? done(err) : done(null, data)
  );
};

const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 })
    .exec((err, data) => (err ? done(err) : done(null, data)));
};

module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};