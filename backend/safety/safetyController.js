const twilio = require("twilio");
const EmergencyContact = require("./emergencyModel");

// ================= TWILIO SETUP =================
const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// ================= DASHBOARD =================
exports.dashboard = (req, res) => {
  res.json({
    module: "Safety",
    features: [
      "SOS Emergency Alert",
      "Share Live Location",
      "Fake Call Simulation",
      "Safety Tips",
      "AI Scream Detection",
      "Add Emergency Contact"
    ]
  });
};

// ================= SAVE EMERGENCY CONTACT =================
exports.saveContact = async (req, res) => {
  console.log("SAVE CONTACT HIT");
  try {

    const { contactName, contactPhone } = req.body;

    console.log("Saving contact:", contactName, contactPhone);
  
    if (!contactName || !contactPhone) {
      return res.json({ message: "Missing fields" });
    }

    const contact = await EmergencyContact.create({
      contactName,
      contactPhone
    });

    console.log("Saved in DB:", contact);

    res.json({ message: "Emergency Contact Saved 💜" });

  } catch (err) {
    console.error("SAVE ERROR:", err);
    res.status(500).json({ message: "Error saving contact" });
  }
};
// ================= UPGRADED SOS ALERT =================
exports.sosAlert = async (req, res) => {
  console.log("SOS HIT");

  try {

    // 🔥 Completely skip DB and Twilio
    res.json({
      message: "SOS Backend Working Successfully"
    });

  } catch (err) {
    console.error("SOS ERROR:", err);
    res.status(500).json({ message: "SOS failed" });
  }
};
// ================= LOCATION =================
exports.shareLocation = (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    res.json({
      locationMessage: `Live Location Shared: https://maps.google.com/?q=${latitude},${longitude}`
    });
  } catch (err) {
    res.status(500).json({ message: "Location Error" });
  }
};

// ================= FAKE CALL =================
exports.fakeCall = (req, res) => {
  try {
    res.json({
      message: "📞 Incoming Fake Call from Mom..."
    });
  } catch (err) {
    res.status(500).json({ message: "Fake Call Error" });
  }
};

// ================= SAFETY TIPS =================
exports.safetyTips = (req, res) => {
  res.json({
    tips: [
      "Avoid isolated areas at night.",
      "Share your live location with trusted contacts.",
      "Keep emergency numbers on speed dial.",
      "Use verified transport services."
    ]
  });
};

exports.sendSOS = async (req, res) => {

  console.log("SEND SOS FUNCTION CALLED");  // 👈 ADD THIS LINE

  try {

    const { userName, locationLink } = req.body;

    // Get contacts from DB
    const contacts = await EmergencyContact.find();

    if (!contacts.length) {
      return res.status(400).json({
        message: "No emergency contacts saved"
      });
    }

    const message = `
🚨 EMERGENCY ALERT 🚨

${userName} needs immediate help!

Live Location:
${locationLink}
`;

    const smsPromises = contacts.map((contact) =>
      client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE,
        to: contact.contactPhone,
      })
    );

    await Promise.all(smsPromises);

    res.json({ message: "SOS sent successfully 🚨" });

  } catch (error) {
    console.error("SOS ERROR:", error);
    res.status(500).json({ message: "SOS failed" });
  }
};
exports.sosCall = async (req, res) => {

  try {

    const { userName, locationLink } = req.body;

    const contacts = await EmergencyContact.find();

    if (!contacts.length) {
      return res.status(400).json({
        message: "No emergency contacts saved"
      });
    }

    const callPromises = contacts.map((contact) =>
      client.calls.create({
        twiml: `<Response>
                  <Say voice="alice">
                    Emergency Alert! ${userName} needs help.
                    Location link sent via SMS.
                  </Say>
                </Response>`,
        from: process.env.TWILIO_PHONE,
        to: contact.contactPhone
      })
    );

    await Promise.allSettled(callPromises);

    res.json({ message: "Emergency calls initiated 🚨" });

  } catch (error) {
    console.error("CALL ERROR:", error);
    res.status(500).json({ message: "Call failed" });
  }
};