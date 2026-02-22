const Scheme = require("../models/Scheme");

exports.recommendSchemes = async (req, res) => {

  try {
    const { age, income, stage, state } = req.body;

    const userAge = Number(age);
    const userIncome = Number(income);

    const schemes = await Scheme.find({ stage });

    let eligibleSchemes = [];

    schemes.forEach(scheme => {

      let reasons = [];

      if (userAge >= scheme.minAge && userAge <= scheme.maxAge) {
        reasons.push("Age matches eligibility criteria");
      }

      if (userIncome <= scheme.incomeLimit) {
        reasons.push("Income within scheme limit");
      }

      if (scheme.state === "all" || scheme.state.toLowerCase() === state.toLowerCase()) {
        reasons.push("Available in your state");
      }

      if (reasons.length === 3) {
        eligibleSchemes.push({
          name: scheme.name,
          description: scheme.description,
          officialLink: scheme.officialLink,
          explanation: reasons
        });
      }
    });

    if (eligibleSchemes.length === 0) {
      return res.json({ message: "No schemes matched your eligibility." });
    }

    res.json(eligibleSchemes);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
