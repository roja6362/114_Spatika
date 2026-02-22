require("dotenv").config();
const connectDB = require("./config/db");
const Scholarship = require("./student/scholarshipModel");

const seed = async () => {
  await connectDB();

  await Scholarship.deleteMany();

  await Scholarship.insertMany([
    {
      name: "AICTE Pragati Scholarship",
      field: "engineering",
      minMarks: 60,
      incomeLimit: 800000,
      state: "all",
      gender: "female"
    },
    {
      name: "National Merit Scholarship",
      field: "any",
      minMarks: 75,
      incomeLimit: 500000,
      state: "all",
      gender: "any"
    }
  ]);

  console.log("Seeded Successfully");
  process.exit();
};

seed();
