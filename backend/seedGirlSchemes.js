const mongoose = require("mongoose");
const Scheme = require("./models/Scheme");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {

    await Scheme.deleteMany({ stage: "girl" });

    await Scheme.insertMany([
      {
        name: "Sukanya Samriddhi Yojana",
        stage: "girl",
        incomeLimit: 500000,
        description: "A savings scheme for girl child education and marriage.",
        officialLink: "https://www.myscheme.gov.in/schemes/ssy"
      },
      {
        name: "Beti Bachao Beti Padhao",
        stage: "girl",
        incomeLimit: 300000,
        description: "Government initiative supporting girl education and welfare.",
        officialLink: "https://www.myscheme.gov.in/schemes/bbbp"
      }
    ]);

    console.log("Girl schemes seeded successfully");
    process.exit();

  })
  .catch(err => console.log(err));
