const twilio = require("twilio");

exports.generateVideoToken = (identity, roomName) => {
  const AccessToken = twilio.jwt.AccessToken;
  const VideoGrant = AccessToken.VideoGrant;

  const token = new AccessToken(
    process.env.TWILIO_SID,
    process.env.TWILIO_API_KEY,
    process.env.TWILIO_API_SECRET,
    { identity }
  );

  token.addGrant(new VideoGrant({ room: roomName }));
  return token.toJwt();
};