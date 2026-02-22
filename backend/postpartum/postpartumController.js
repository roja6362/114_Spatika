exports.dashboard = (req, res) => {
  res.json({
    module: "Postpartum",
    features: [
      "Health Log",
      "Depression Risk Assessment",
      "Recovery Dashboard",
      "Care & Guidance"
    ]
  });
};