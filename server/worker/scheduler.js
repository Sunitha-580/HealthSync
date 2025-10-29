// Cron job that checks reminder time every minute and triggers SMS

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cron = require("node-cron");

dotenv.config();

const Medication = require("../models/Medication");
const User = require("../models/User");

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Worker: MongoDB connected successfully");
    console.log("🔄 Medication scheduler started...");
  })
  .catch((err) => {
    console.error("❌ Worker MongoDB error:", err);
    process.exit(1);
  });

// Run every minute to check for medications
cron.schedule("* * * * *", async () => {
  try {
    const now = new Date();
    console.log(`⏰ Scheduler running at: ${now.toLocaleString()}`);

    // Find medications that are due and not yet notified
    const meds = await Medication.find({
      scheduledAt: {
        $lte: new Date(now.getTime() + 5 * 60 * 1000), // 5 minutes buffer
        $gte: new Date(now.getTime() - 5 * 60 * 1000), // Also check past 5 minutes
      },
      notified: false,
    });

    console.log(`📋 Found ${meds.length} medications due for notification`);

    for (const med of meds) {
      try {
        // Get user data separately - FIXED: Get correct user for each medication
        const user = await User.findById(med.userId);

        if (!user) {
          console.log(`❌ User not found for medication: ${med.medName}`);
          continue;
        }

        const userPhone = user.phone || med.userPhone;

        console.log(`👤 Processing for user: ${user.name} (${user.phone})`);

        if (!userPhone) {
          console.log(`❌ No phone number for user: ${user.name}`);
          continue;
        }

        // Format phone number
        const formattedPhone = userPhone.replace(/\D/g, "");
        const fullTo = formattedPhone.startsWith("+")
          ? formattedPhone
          : `+${formattedPhone}`;

        console.log(`📱 Sending to: ${fullTo} (${user.name})`);

        // Create personalized message with CORRECT user name
        const message = `🔔 HealthSync Reminder 🔔\n\nHello ${user.name},\n\nIt's time to take your medication:\n\n💊 ${med.medName}\n📏 Dose: ${med.dose}\n⏰ Time: ${med.localTime}\n\nStay healthy! 💙`;

        // Use the real SMS sender
        const sendSMS = require("../utils/sendSMS-real");
        const smsResult = await sendSMS(fullTo, message);

        if (smsResult.success) {
          // Mark as notified
          med.notified = true;
          med.lastNotified = new Date();
          await med.save();

          if (smsResult.real) {
            console.log(
              `✅ REAL SMS sent to ${user.name} for "${med.medName}"`
            );
          } else {
            console.log(`✅ SIMULATED SMS for ${user.name} - "${med.medName}"`);
          }
        } else {
          console.error(
            `❌ Failed to send SMS for ${user.name}:`,
            smsResult.error
          );
        }
      } catch (medError) {
        console.error(`❌ Error processing medication:`, medError);
      }
    }

    if (meds.length === 0) {
      console.log("✅ No medications due at this time");
    }
  } catch (err) {
    console.error("❌ Scheduler error:", err);
  }
});
