// Integrates Twilio to send real SMS

const twilio = require("twilio");
require("dotenv").config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

// Check if Twilio credentials are available
if (!accountSid || !authToken || !twilioPhone) {
  console.warn("❌ Twilio credentials missing. Using simulation.");
  module.exports = require("./sendSMS-simple");
} else {
  const client = twilio(accountSid, authToken);

  const sendSMS = async (to, message) => {
    try {
      // Format phone number
      const formattedTo = to.replace(/\D/g, "");
      const fullTo = formattedTo.startsWith("+")
        ? formattedTo
        : `+${formattedTo}`;

      console.log(`📱 Attempting to send real SMS to: ${fullTo}`);
      console.log(`💬 Message: ${message}`);

      const result = await client.messages.create({
        body: message,
        from: twilioPhone,
        to: fullTo,
      });

      console.log(`✅ Real SMS sent successfully: ${result.sid}`);
      return { success: true, sid: result.sid, real: true };
    } catch (error) {
      console.error("❌ Twilio SMS error:", error.message);

      // Fallback to simulation if Twilio fails
      console.log("🔄 Falling back to simulation...");
      const simulated = require("./sendSMS-simple");
      return await simulated(to, message);
    }
  };

  module.exports = sendSMS;
}
